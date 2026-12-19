// Uses only Node.js built-ins, so that the action needs no node_modules folder.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// Shows the message as an error in the workflow run and fails the step
function setFailed(message) {
    const escaped = message.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
    console.log(`::error::${escaped}`);
    process.exitCode = 1;
}

try {
    // The runner passes the input xcode-select-version in this environment variable
    const xcodeVersion = (process.env['INPUT_XCODE-SELECT-VERSION'] ?? '').trim();
    const xcodePath = `/Applications/Xcode_${xcodeVersion}.app`;

    if (existsSync(xcodePath)) {
        execFileSync('sudo', ['xcode-select', '-s', xcodePath], { stdio: 'inherit' });
    } else {
        setFailed(`Xcode ${xcodeVersion} not installed`);
    }
} catch (error) {
    setFailed(error.message);
}
