import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SOZIATokenModule = buildModule("SOZIATokenModule", (m) => {
    // TODO: replace with real addresses
    const companyWallet = m.getParameter("companyWallet", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const teamWallet = m.getParameter("teamWallet", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const advisoryWallet = m.getParameter("advisoryWallet", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const communityWallet = m.getParameter("communityWallet", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const stakingWallet = m.getParameter("stakingWallet", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const initialOperators = m.getParameter("initialOperators", ["0xd86C9223842C2544210A9A06646cECb3Deb4eE2c"]);
    const initialThreshold = m.getParameter("initialThreshold", 1);

    const token = m.contract("SOZIAToken", [
        companyWallet,
        teamWallet,
        advisoryWallet,
        communityWallet,
        stakingWallet,
        initialOperators,
        initialThreshold,
    ]);

    return { token };
});

export default SOZIATokenModule;