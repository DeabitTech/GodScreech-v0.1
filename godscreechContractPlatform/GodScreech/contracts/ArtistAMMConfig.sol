// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

import "./ArtistToken.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";



interface IGodScreechFactory {

    event PairCreated(address indexed token0, address indexed token1, address pair, uint);

    event SetFeeTo(address indexed user, address indexed _feeTo);

    event SetMigrator(address indexed user, address indexed _migrator);

    event FeeToSetter(address indexed user, address indexed feeToSetter);



    function feeTo() external view returns (address _feeTo);

    function feeToSetter() external view returns (address _fee);

    function migrator() external view returns (address _migrator);



    function getPair(address tokenA, address tokenB) external view returns (address pair);



    function createPair(address tokenA, address tokenB) external returns (address pair);

    function setMigrator(address) external;

    function setFeeTo(address) external;

    function setFeeToSetter(address) external;

}

interface IGodScreechYeldFarm {
    function add(uint256 _allocPoint, IERC20 _lpToken, bool _withUpdate) external;
    function checkPoolId(IERC20 _lpToken) external returns(uint256);
}


contract ArtistAMMConfig is Ownable {
    using SafeERC20 for IERC20;
    address public GOS;
    address public WETH;
    address public factory;
    address public yeldFarm;
    address public router;
    address public artistStrategyConfManager;
    
    
    mapping (address => address[]) public artistsAMMBook;

   

 
    constructor(address _gos, address _weth, address _factory, address _yeldFarm, address _router){
        GOS = _gos;
        WETH = _weth;
        factory = _factory;
        yeldFarm = _yeldFarm;
        router = _router;
    }

    function getArtistAMMBook() external view returns (address pair,address artistToken){
        address[] memory couple = artistsAMMBook[msg.sender];
        pair = couple[1];
        artistToken = couple[0];



    }

    function setArtistStrategyConfManager(address _artistStrategyConfManager) external onlyOwner returns(bool isok) {
        artistStrategyConfManager = _artistStrategyConfManager;
        isok = true;
    } 
    

    modifier onlyArtistStrategyConfManager() {
        require(msg.sender == artistStrategyConfManager,'artist AMM manager: not you');
        _;
    }

    function artistConf(string memory _tokenName,string memory _tokenSymbol) external returns(bool){
       
        require(artistsAMMBook[msg.sender].length<1,'artist found, artist cannot have multiple pools');
        ArtistToken artistToken = new ArtistToken(_tokenName,_tokenSymbol);
        address artistTokenAddress = address(artistToken);
        (address pairNative,) = (IGodScreechFactory(factory).createPair(artistTokenAddress,WETH),IGodScreechFactory(factory).createPair(artistTokenAddress,GOS));
        
        IGodScreechYeldFarm(yeldFarm).add(10,IERC20(pairNative),true);

        artistsAMMBook[msg.sender] = [artistTokenAddress,pairNative];
      
        return true;


    }


    function getVaultRequiredInfo(address artist) external onlyArtistStrategyConfManager returns(address _want,uint256 _poolId,address _chef, address native, address output,address _unirouter) {
        require(artistsAMMBook[artist].length>1,'artist strategy manager: artist not found');
        _want = artistsAMMBook[artist][1];
        _poolId = IGodScreechYeldFarm(yeldFarm).checkPoolId(IERC20(_want));
        _chef = yeldFarm;
        native = WETH;
        output = GOS;
        _unirouter = router;

    }


    function getPoolId(address artist) external returns(uint256 poolId){
        address _want = artistsAMMBook[artist][1];
        poolId = IGodScreechYeldFarm(yeldFarm).checkPoolId(IERC20(_want));
    }

    

}