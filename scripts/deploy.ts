import { network } from "hardhat";

async function main() {

    const { ethers } = await network.create();

    // Get six member wallet addresses
    const signers = await ethers.getSigners();

    const members = signers.slice(0, 6);

    const memberAddresses = await Promise.all(
        members.map(member => member.getAddress())
    );

    // Deploy The Egg contract
    const egg = await ethers.deployContract(
        "TheEgg",
        [memberAddresses]
    );

    await egg.waitForDeployment();

    console.log("The Egg Contract deployed successfully!");

    console.log(
        "Contract Address:",
        await egg.getAddress()
    );

    console.log("Authorized Members:");

    memberAddresses.forEach((address, index) => {
        console.log(`Member ${index + 1}: ${address}`);
    });

}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});