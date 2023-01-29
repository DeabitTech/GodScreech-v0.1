// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

import "./Vault.sol";
import "./interfaces/IStrategyPL.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

interface IArtistStrategyConfig {
    function getStrategyAddress(address artist) external view returns(address strategyAddress);
    function updateBook(address artistVault,address artist) external;
    
}
contract ArtistVaultConfig {
    address public artistAMMConfigAddress;
    address public artistStrategyConfigAddress;
    

    constructor(address _artistAMMConfigAddress, address _artistStrategyConfigAddress){
        artistAMMConfigAddress = _artistAMMConfigAddress;
        artistStrategyConfigAddress = _artistStrategyConfigAddress;

    }

    function artistVault(string memory _tokenName,string memory _tokenSymbol) external {
        address strategyAddress = IArtistStrategyConfig(artistStrategyConfigAddress).getStrategyAddress(msg.sender);
        Vault artistVaultContract = new Vault(IStrategy(strategyAddress),_tokenName,_tokenSymbol,0);
        IArtistStrategyConfig(artistStrategyConfigAddress).updateBook(address(artistVaultContract), msg.sender);
    }
}
