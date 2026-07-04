import * as core from '@actions/core';
import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

try {
    const xcodeVersion = core.getInput('xcode-select-version');
    const xcodePath = `/Applications/Xcode_${xcodeVersion}.app`;

    if(existsSync(xcodePath)) {
        execSync(`sudo xcode-select -s ${xcodePath}`);
    } else {
        core.setFailed(`Xcode ${xcodeVersion} not installed`);
    }
} catch (error) {
    core.setFailed(error.message);
}
