const Web3 = require('web3');
const BigNumber = require('bignumber.js');

const web3 = new Web3('https://bsc-dataseed.binance.org');
const godScreechTokenAddress = '0x67c2Cc781dcC422320a22F52327a5b2DcAF7625E';
const godiTokenAddress = '0x2d3189F2c4F03b13c257286D162F58223B1B08b2';
const masterchefAddress = '0x659E06590578245F28682737dA6B7Bf911b9358B';
const factoryAddress = '0xea40b22Dd37529197A6FD0E0F97e49F93B201500';
const routerAddress = '0x05a5BDC00B0e67FB543e4Ed7F09d5a5526F70821';

const godScreechTokenAbi = [
    // Add the ABI of the GodScreechToken contract here
];
const godiTokenAbi = [
    // Add the ABI of the GodiToken contract here
];
const masterchefAbi = [
    // Add the ABI of the Masterchef contract here
];
const factoryAbi = [
    // Add the ABI of the Factory contract here
];
const routerAbi = [
    // Add the ABI of the Router contract here
];

const godScreechToken = new web3.eth.Contract(godScreechTokenAbi, godScreechTokenAddress);
const godiToken = new web3.eth.Contract(godiTokenAbi, godiTokenAddress);
const masterchef = new web3.eth.Contract(masterchefAbi, masterchefAddress);
const factory = new web3.eth.Contract(factoryAbi, factoryAddress);
const router = new web3.eth.Contract(routerAbi, routerAddress);

async function getTVL() {
    const godScreechReserves = await factory.methods.getReserves(godScreechTokenAddress, godiTokenAddress).call();
    const godiReserves = await factory.methods.getReserves(godiTokenAddress, web3.utils.toHex('0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c')).call();
    const godScreechPrice = new BigNumber(godScreechReserves._reserve1).div(godScreechReserves._reserve0);
    const godiPrice = new BigNumber(godiReserves._reserve1).div(godiReserves._reserve0);
    const lpTotalSupply = await godScreechToken.methods.totalSupply().call();
    const lpBalance = await godScreechToken.methods.balanceOf(masterchefAddress).call();
    const lpValue = godScreechPrice.times(godiPrice).times(lpBalance).times(2).div(lpTotalSupply);
    const godiTotalSupply = await godiToken.methods.totalSupply().call();
    const godiBalance = await godiToken.methods.balanceOf(masterchefAddress).call();
    const godiValue = godiPrice.times(godiBalance).times(2).div(godiTotalSupply);
    const totalValueLocked = lpValue.plus(godiValue);
    return totalValueLocked;
}

async function getAPY() {
    const block = await web3.eth.getBlock('latest');
    const totalAllocPoint = await masterchef.methods.totalAllocPoint().call();
    const poolInfo = await masterchef.methods.poolInfo(0).call();
    const rewardPerBlock = new BigNumber(poolInfo.allocPoint).div(totalAllocPoint).times(poolInfo.rewardPerShare);
    const rewardPerYear = rewardPerBlock.times(31536000).div(new BigNumber(block.timestamp).minus(poolInfo.lastRewardBlock));
    const totalStaked = await godScreechToken.methods.balanceOf(masterchefAddress).call();
    const lpTokenPrice = await getLPPrice();
    const tvl = lpTokenPrice.times(totalStaked);
    const apy = rewardPerYear.div(tvl);
    return apy;
}


async function getLPPrice() {
    const pairAddress = await factory.methods.getPair(godScreechTokenAddress, godiTokenAddress).call();
    const pairContract = new web3.eth.Contract(routerAbi, pairAddress);
    const [godScreechReserve, godiReserve] = await Promise.all([
        godScreechToken.methods.balanceOf(pairAddress).call(),
        godiToken.methods.balanceOf(pairAddress).call()
    ]);
    const godScreechPrice = new BigNumber(godiReserve).div(godScreechReserve);
    const godiPrice = new BigNumber(godScreechReserve).div(godiReserve);
    const [godScreechToBNBPrice, godiToBNBPrice] = await Promise.all([
        router.methods.getAmountsOut(godScreechPrice, [godScreechTokenAddress, routerAddress, web3.utils.toHex('0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c')]).call(),
        router.methods.getAmountsOut(godiPrice, [godiTokenAddress, routerAddress, web3.utils.toHex('0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c')]).call()
    ])
    const lpTokenPrice = new BigNumber(godScreechToBNBPrice[2]).times(2).div(godiToBNBPrice[1]);
    return lpTokenPrice;
}

async function getAPR() {
    const apy = await getAPY();
    const apr = apy.times(365);
    return apr;
}

// Call the functions to get the TVL, APY and APR
getTVL().then(tvl => console.log(`TVL: ${tvl.toFixed(2)}`));
getAPY().then(apy => console.log(`APY: ${apy.times(100).toFixed(2)}%`));
getAPR().then(apr => console.log(`APR: ${apr.times(100).toFixed(2)}%`));




// The above code connects to the Binance Smart Chain network, initializes the contracts with their respective addresses and ABI files, and then defines three functions to calculate the TVL, APY, and APR of the farm pool.

// The `getTVL` function calculates the TVL by fetching the reserves of the two tokens in the liquidity pool, computing their prices, and then multiplying the prices by the number of tokens in the Masterchef contract.

// The `getAPY` function calculates the APY by computing the rewards per year, dividing it by the TVL, and then multiplying by 100 to convert it to a percentage.

// The `getAPR` function calculates the APR by multiplying the APY by 365.

// Finally, the last three lines of code call each of these functions and print the results to the console.

