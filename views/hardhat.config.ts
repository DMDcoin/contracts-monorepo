import { defineConfig } from "hardhat/config";

import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import hardhatUpgrades from "@openzeppelin/hardhat-upgrades";

import { createBaseConfig } from "../hardhat.base.js";

const base = createBaseConfig({
    viaIR: true,
});

export default defineConfig({
    ...base,
    plugins: [hardhatEthers, hardhatUpgrades, ...base.plugins],
    paths: {
        ...base.paths,
        tests: {
            solidity: "./test",
        },
    },
    test: {
        solidity: {
            ffi: true,
        },
    },
    coverage: {
        skipFiles: ["interfaces"],
    },
    contractSizer: {
        ...base.contractSizer,
        only: [/DMDAggregator/i],
    },
});
