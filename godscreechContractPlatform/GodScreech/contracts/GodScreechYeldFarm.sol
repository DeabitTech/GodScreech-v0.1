// SPDX-License-Identifier: MIT



pragma solidity ^0.8.0;



import "./SafeMath.sol";

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";



import "./GodScreechToken.sol";

import "./GODIToken.sol";






interface IMigratorChef {

  

    function migrate(IERC20 token) external returns (IERC20);

}






contract GodScreechYeldFarm is Ownable, ReentrancyGuard {

    using SafeMath for uint256;

    using SafeERC20 for IERC20;



    

    struct UserInfo {

        uint256 amount; // How many LP tokens the user has provided.

        uint256 rewardDebt; // Reward debt. See explanation below.

        

    }



    // Info of each pool.

    struct PoolInfo {

        IERC20 lpToken; // Address of LP token contract.

        uint256 allocPoint; // How many allocation points assigned to this pool. CTENAs to distribute per block.

        uint256 lastRewardBlock; // Last block number that CTENAs distribution occurs.

        uint256 accGOSPerShare; // Accumulated GOS's per share, times 1e12. See below.

    }



    //** ADDRESSES **//





    GodScreech public godScreech;

    // The GODI TOKEN!

    GODI public godi;

    // Team address, which recieves 1.5 GOS per block (mutable by team)

    address public team = msg.sender;

    // Treasury address, which recieves 1.5 GOS per block (mutable by team and treasury)

    address public treasury = msg.sender;

    // The migrator contract. It has a lot of power. Can only be set through governance (treasury).

    IMigratorChef public migrator;



    // ** GLOBAL VARIABLES ** //



    // CTENA tokens created per block.

    uint256 public gosPerBlock = 16e18; // 16 GOS per block minted

    // Bonus muliplier for early ctena makers.

    uint256 public bonusMultiplier = 1;

    // The block number when ctena mining starts.

    uint256 public startBlock = block.number;

    // Total allocation points. Must be the sum of all allocation points in all pools.

    uint256 public totalAllocPoint = 0;



    // ** POOL VARIABLES ** //



    // Info of each pool.

    PoolInfo[] public poolInfo;

    // Info of each user that stakes LP tokens.

    mapping(uint256 => mapping(address => UserInfo)) public userInfo;





    event Team(address team);

    event Treasury(address treasury);

    event Deposit(address indexed user, uint256 indexed pid, uint256 amount);

    event Withdraw(address indexed user, uint256 indexed pid, uint256 amount);



    constructor(

        GodScreech _godScreech,

        GODI _godi

    )  {

        godScreech = _godScreech;

        godi = _godi;

      

        poolInfo.push(

            PoolInfo({

                lpToken: _godScreech,

                allocPoint: 1000,

                lastRewardBlock: startBlock,

                accGOSPerShare: 0

            })

        );



        totalAllocPoint = 1000;

    }
    address public artistAMMManager;
    function setArtistAMMManager(address _artistAMMManager) external onlyOwner {
        artistAMMManager = _artistAMMManager;
    }

    modifier onlyArtistAMMManager() {
        require(msg.sender == artistAMMManager, 'yeldfarm: not you');
        _;
    }



    modifier validatePoolByPid(uint256 _pid) {

        require(_pid < poolInfo.length, "pool does not exist");

        _;

    }



    // VALIDATION -- ELIMINATES POOL DUPLICATION RISK -- NONE

    function checkPoolDuplicate(IERC20 _token


    ) internal view {

        uint256 length = poolInfo.length;

        for (uint256 pid = 0; pid < length; ++pid) {

            require(poolInfo[pid].lpToken != _token, "add: existing pool");

        }

    }

    function checkPoolId(IERC20 _token
    

    ) external view returns(uint256 poolId) {

        uint256 length = poolInfo.length;
        
        for (uint256 pid = 0; pid < length; ++pid) {

            if(poolInfo[pid].lpToken == _token){
                poolId = pid;
            }

        }

    }



    function updateMultiplier(uint256 multiplierNumber) public {

        require(msg.sender == treasury, "updateMultiplier: only treasury may update");

        bonusMultiplier = multiplierNumber;

    }



    function poolLength() external view returns (uint256) {

        return poolInfo.length;

    }



    // ADD -- NEW LP TOKEN POOL -- OWNER

    function add(uint256 _allocPoint, IERC20 _lpToken, bool _withUpdate) public onlyArtistAMMManager {

        checkPoolDuplicate(_lpToken);

        addPool(_allocPoint, _lpToken, _withUpdate);

    }



    function addPool(uint256 _allocPoint, IERC20 _lpToken, bool _withUpdate) internal {

        if (_withUpdate) {

            massUpdatePools();

        }

        uint256 lastRewardBlock =

            block.number > startBlock ? block.number : startBlock;

        totalAllocPoint = totalAllocPoint.add(_allocPoint);

        poolInfo.push(

            PoolInfo({

                lpToken: _lpToken,

                allocPoint: _allocPoint,

                lastRewardBlock: lastRewardBlock,

                accGOSPerShare: 0

            })

        );

        updateStakingPool();

    }



    // UPDATE -- ALLOCATION POINT -- OWNER

    function set(uint256 _pid, uint256 _allocPoint, bool _withUpdate) public onlyOwner validatePoolByPid(_pid) {

        require(_pid < poolInfo.length, "set: pool does not exist");

        if (_withUpdate) {

            massUpdatePools();

        }

        uint256 prevAllocPoint = poolInfo[_pid].allocPoint;

        poolInfo[_pid].allocPoint = _allocPoint;

        if (prevAllocPoint != _allocPoint) {

            totalAllocPoint = totalAllocPoint.sub(prevAllocPoint).add(

                _allocPoint

            );

            updateStakingPool();

        }

    }



    // UPDATE -- STAKING POOL -- INTERNAL

    function updateStakingPool() internal {

        uint256 length = poolInfo.length;

        uint256 points = 0;

        for (uint256 pid = 1; pid < length; ++pid) {

            points = points.add(poolInfo[pid].allocPoint);

        }

        if (points != 0) {

            points = points.div(3);

            totalAllocPoint = totalAllocPoint.sub(poolInfo[0].allocPoint).add(

                points

            );

            poolInfo[0].allocPoint = points;

        }

    }



    // SET -- MIGRATOR CONTRACT -- OWNER

    function setMigrator(IMigratorChef _migrator) public {

        require(msg.sender == treasury, "setMigrator: must be from treasury");

        migrator = _migrator;

    }



    // MIGRATE -- LP TOKENS TO ANOTHER CONTRACT -- MIGRATOR

    function migrate(uint256 _pid) public validatePoolByPid(_pid) {

        require(address(migrator) != address(0), "migrate: no migrator");

        PoolInfo storage pool = poolInfo[_pid];

        IERC20 lpToken = pool.lpToken;

        uint256 bal = lpToken.balanceOf(address(this));

        lpToken.safeApprove(address(migrator), bal);

        IERC20 newLpToken = migrator.migrate(lpToken);

        require(bal == newLpToken.balanceOf(address(this)), "migrate: bad");

        pool.lpToken = newLpToken;

    }



    // VIEW -- BONUS MULTIPLIER -- PUBLIC

    function getMultiplier(uint256 _from, uint256 _to) public view returns (uint256) {

        return _to.sub(_from).mul(bonusMultiplier);

    }



    // VIEW -- PENDING CTENA

    function pendingGOS(uint256 _pid, address _user) external view returns (uint256) {

        PoolInfo storage pool = poolInfo[_pid];

        UserInfo storage user = userInfo[_pid][_user];

        uint256 accGOSPerShare = pool.accGOSPerShare;

        uint256 lpSupply = pool.lpToken.balanceOf(address(this));

        if (block.number > pool.lastRewardBlock && lpSupply != 0) {

            uint256 multiplier =

                getMultiplier(pool.lastRewardBlock, block.number);

            uint256 gosReward =

                multiplier.mul(gosPerBlock).mul(pool.allocPoint).div(

                    totalAllocPoint

                );

            accGOSPerShare = accGOSPerShare.add(

                gosReward.mul(1e12).div(lpSupply)

            );

        }

        return user.amount.mul(accGOSPerShare).div(1e12).sub(user.rewardDebt);

    }



    // UPDATE -- REWARD VARIABLES FOR ALL POOLS (HIGH GAS POSSIBLE) -- PUBLIC

    function massUpdatePools() public {

        uint256 length = poolInfo.length;

        for (uint256 pid = 0; pid < length; ++pid) {

            updatePool(pid);

        }

    }



    // UPDATE -- REWARD VARIABLES (POOL) -- PUBLIC

    function updatePool(uint256 _pid) public validatePoolByPid(_pid) {

        PoolInfo storage pool = poolInfo[_pid];

        if (block.number <= pool.lastRewardBlock) {

            return;

        }

        uint256 lpSupply = pool.lpToken.balanceOf(address(this));

        if (lpSupply == 0) {

            pool.lastRewardBlock = block.number;

            return;

        }

      
        uint256 multiplier = getMultiplier(pool.lastRewardBlock, block.number);

        uint256 gosReward =

            multiplier.mul(gosPerBlock).mul(pool.allocPoint).div(

                totalAllocPoint

            );

        uint256 adminFee = gosReward.mul(1000).div(10650);

        uint256 netReward = gosReward.sub(adminFee.mul(2));

       

        godScreech.mint(team, adminFee); // 1.50 GOS per block to team (9.375%)
        

        

        godScreech.mint(treasury, adminFee); // 1.50 GOS per block to treasury (9.375%)

        



        godScreech.mint(address(godi), netReward);



        pool.accGOSPerShare = pool.accGOSPerShare.add(

            netReward.mul(1e12).div(lpSupply)

        );



        pool.lastRewardBlock = block.number;

       

    }



    // DEPOSIT -- LP TOKENS -- LP OWNERS

    function deposit(uint256 _pid, uint256 _amount) public nonReentrant validatePoolByPid(_pid) {

        require(_pid != 0, "deposit GOS by staking");
  


        PoolInfo storage pool = poolInfo[_pid];

        UserInfo storage user = userInfo[_pid][msg.sender];


        updatePool(_pid);
        


        if (user.amount > 0) {

            // already deposited assets

            uint256 pending =

                user.amount.mul(pool.accGOSPerShare).div(1e12).sub(

                    user.rewardDebt

                );

            

            if (pending > 0) {

                 

                // sends pending rewards, if applicable

                safeGOSTransfer(msg.sender, pending);

                

                

            }

        }



        if (_amount > 0) {

            // if adding more

            pool.lpToken.safeTransferFrom(

                address(msg.sender),

                address(this),

                _amount

            );
          
           

            user.amount = user.amount.add(_amount);

        }

        

        user.rewardDebt = user.amount.mul(pool.accGOSPerShare).div(1e12);

        

        

                

        emit Deposit(msg.sender, _pid, _amount);

    

    }

     bool public isOk;
    function setBool() external {
        isOk = isOk ? false : true;
    }



    // WITHDRAW -- LP TOKENS -- STAKERS

    function withdraw(uint256 _pid, uint256 _amount) public nonReentrant validatePoolByPid(_pid) {

        require(_pid != 0, "withdraw GOS by unstaking");

        PoolInfo storage pool = poolInfo[_pid];

        UserInfo storage user = userInfo[_pid][msg.sender];

        require(user.amount >= _amount, "withdraw: not good");



        updatePool(_pid);

        uint256 pending =

            user.amount.mul(pool.accGOSPerShare).div(1e12).sub(

                user.rewardDebt

            );

        if (pending > 0) {

            safeGOSTransfer(msg.sender, pending);

        }

        if (_amount > 0) {

            user.amount = user.amount.sub(_amount);

            pool.lpToken.safeTransfer(address(msg.sender), _amount);

        }

        user.rewardDebt = user.amount.mul(pool.accGOSPerShare).div(1e12);

        emit Withdraw(msg.sender, _pid, _amount);

    }



    // STAKE -- GOS TO MASTERCHEF -- PUBLIC GOS HOLDERS

    function enterStaking(uint256 _amount) public nonReentrant {

        PoolInfo storage pool = poolInfo[0];

        UserInfo storage user = userInfo[0][msg.sender];

        updatePool(0);

        if (user.amount > 0) {

            uint256 pending =

                user.amount.mul(pool.accGOSPerShare).div(1e12).sub(

                    user.rewardDebt

                );

            if (pending > 0) {

                safeGOSTransfer(msg.sender, pending);

            }

        }

        if (_amount > 0) {

            pool.lpToken.safeTransferFrom(

                address(msg.sender),

                address(this),

                _amount

            );

            user.amount = user.amount.add(_amount);

        }

        user.rewardDebt = user.amount.mul(pool.accGOSPerShare).div(1e12);



        godi.mint(msg.sender, _amount);

        emit Deposit(msg.sender, 0, _amount);

    }



    // WITHDRAW -- GOS tokens from STAKING.

    function leaveStaking(uint256 _amount) public nonReentrant {

        PoolInfo storage pool = poolInfo[0];

        UserInfo storage user = userInfo[0][msg.sender];

        require(user.amount >= _amount, "withdraw: not good");

        updatePool(0);

        uint256 pending =

            user.amount.mul(pool.accGOSPerShare).div(1e12).sub(

                user.rewardDebt

            );

        if (pending > 0) {

            safeGOSTransfer(msg.sender, pending);

        }

        if (_amount > 0) {

            user.amount = user.amount.sub(_amount);

            pool.lpToken.safeTransfer(address(msg.sender), _amount);

        }

        user.rewardDebt = user.amount.mul(pool.accGOSPerShare).div(1e12);



        godi.burn(_amount);

        emit Withdraw(msg.sender, 0, _amount);

    }



    // TRANSFER -- TRANSFERS SOY -- INTERNAL

    function safeGOSTransfer(address _to, uint256 _amount) internal {

        godi.safeGOSTransfer(_to, _amount);

    }



    // UPDATE -- TREASURY ADDRESS -- TREASURY || TEAM

    function newTreasury(address _treasury) public {

        require(

            msg.sender == treasury || msg.sender == team,

            "treasury: invalid permissions"

        );

        treasury = _treasury;

        emit Treasury(_treasury);

    }



    // UPDATE -- TEAM ADDRESS -- TEAM

    function newTeam(address _team) public {

        require(msg.sender == team, "team: le who are you?");

        team = _team;

        emit Team(_team);

    }

}
