pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract TheEgg is ERC20 {

    mapping(address => bool) public members;

    modifier onlyMember() {
        require(members[msg.sender], "You are not an authorized member");
        _;
    }

    constructor(address[6] memory _members)
        ERC20("The Egg", "EGG")
    {
        for (uint256 i = 0; i < 6; i++) {

            require(_members[i] != address(0), "Invalid address");

            require(!members[_members[i]], "Duplicate member");

            members[_members[i]] = true;
        }
    }

    function mint(address to, uint256 amount)
        public
        onlyMember
    {
        require(to != address(0), "Invalid receiver");

        _mint(to, amount);
    }

}