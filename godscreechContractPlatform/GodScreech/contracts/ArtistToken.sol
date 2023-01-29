// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";


contract ArtistToken is ERC20 {

    constructor(string memory _tokenName,string memory _tokenSymbol) ERC20(_tokenName,_tokenSymbol) {
        
    }

    function mint(address _to, uint256 _amount) external {
        _mint(_to,_amount);
    }
}