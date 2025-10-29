import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SOZIAPresaleModule = buildModule("SOZIAPresaleModule", (m) => {
    const token = m.getParameter("token", "0x6840D50BE3ca77B65D4d97C7f0D1E59bb03f0964");

    const minPurchase = m.getParameter("minPurchase", 1_000000);          // 6 decimals
    const maxPurchase = m.getParameter("maxPurchase", 1_000_000_000000);   // 6 decimals
    const vestingDuration = m.getParameter("vestingDuration", 365 * 24 * 60 * 60);
    const cliffDuration = m.getParameter("cliffDuration", 90 * 24 * 60 * 60);
    const treasury = m.getParameter("treasury", "0xd86C9223842C2544210A9A06646cECb3Deb4eE2c");
    const referrerBonusPercentage = m.getParameter("referrerBonusPercentage", 0);
    const ethPriceFeed = m.getParameter("ethPriceFeed", "0x694AA1769357215DE4FAC081bf1f309aDC325306");
    const vestingPercentage = m.getParameter("vestingPercentage", 80);

    const presale = m.contract("TokenPresale");
    m.call(presale, "initialize", [
        minPurchase,
        maxPurchase,
        vestingDuration,
        cliffDuration,
        treasury,
        referrerBonusPercentage,
        ethPriceFeed,
        vestingPercentage,
    ]);

    m.call(presale, "updateTokenAddress", [token]);

    return { presale };
});

export default SOZIAPresaleModule;