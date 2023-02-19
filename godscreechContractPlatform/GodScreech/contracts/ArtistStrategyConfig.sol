// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;


import "./StratLP.sol";
import "./interfaces/IStrategyPL.sol";
import "./interfaces/IUniswapV2Pair.sol";

interface IArtistAMMConfig {
    function getVaultRequiredInfo(address) external returns(address _want,uint256 _poolId,address _chef, address native, address output, address unirouter);
    
}


contract ArtistStrategyConfig is Ownable {
    address public artistAMMConfigAddress;
    address public artistVaultConfManager;
    mapping (address => address[]) public artistsVaultBook;
    address public want;
    address public token0;
    constructor(address _artistAMMConfigAddress){
        artistAMMConfigAddress = _artistAMMConfigAddress;

    }

    function setArtistVaultConfManager(address _artistVaultConfManager) external onlyOwner {
        artistVaultConfManager = _artistVaultConfManager;
    } 
    
    function getArtistVaultBook() external view returns (address strategy,address vault){
        address[] memory couple = artistsVaultBook[msg.sender];
        vault = couple[1];
        strategy = couple[0];



    }

    modifier onlyArtistVaultConfManager() {
        require(msg.sender == artistVaultConfManager,'artist strategy manager: not you');
        _;
    }

    function artistStrategy() external {
        (address _want,uint256 poolId, address chef, address native,address output,address unirouter) = IArtistAMMConfig(artistAMMConfigAddress).getVaultRequiredInfo(msg.sender);
        want = _want;
        token0 = IUniswapV2Pair(want).token0();
        StrategyCommonChefLP artistStrategyContract = new StrategyCommonChefLP(
            want,
            poolId,
            chef,
            native,
            output,
            unirouter
            
        );
       
        artistsVaultBook[msg.sender] = [address(artistStrategyContract),address(0)];
        

    }

    function getStrategyAddress(address artist) external view onlyArtistVaultConfManager returns(address strategyAddress){
        require(artistsVaultBook[artist].length>1,'artist vault manager: artist not found');
        strategyAddress = artistsVaultBook[artist][0];
    }

    function updateBook(address artistVault,address artist) external onlyArtistVaultConfManager {
        require(artistsVaultBook[artist].length>1,'artist vault manager: artist not found');
        artistsVaultBook[artist][1] = artistVault;
        IStrategy(artistsVaultBook[artist][0]).setVault(artistVault);
    }

    

   
}