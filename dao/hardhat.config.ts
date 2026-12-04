import { defineConfig } from "hardhat/config";

import { daoTasks } from "./tasks/index.js";

import { createBaseConfig } from "../hardhat.base.js";
import { getUpgradeCalldata } from "../scripts/tasks/index.js";

const base = createBaseConfig();

export default defineConfig({
    ...base,
    tasks: [...daoTasks, ...getUpgradeCalldata],
    paths: {
        ...base.paths,
        tests: {
            nodejs: "./test",
        },
    },
    coverage: {
        skipFiles: ["interfaces", "mocks"],
    },
    contractSizer: {
        ...base.contractSizer,
        only: [/DiamondDao/i],
        except: [/Mock/i],
    },
});
