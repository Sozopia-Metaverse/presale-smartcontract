import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SOZIAStakepoolModule = buildModule("SOZIAStakepoolModule", (m) => {
    const stakeToken = m.getParameter("stakeToken", "0x6840D50BE3ca77B65D4d97C7f0D1E59bb03f0964");
    const rewardToken = m.getParameter("rewardToken", "0x6840D50BE3ca77B65D4d97C7f0D1E59bb03f0964");

    const stakepool = m.contract("SOZIAStakepool", [stakeToken, rewardToken]);

    return { stakepool };
});

export default SOZIAStakepoolModule;