import { defineConfig } from 'oxlint';
import { configs } from '@speechanddebate/oxlint-config-nsda';

export default defineConfig({
	...configs.react,
	rules: {
        "import/no-default-export": "off",
        "react/no-unstable-nested-components": "off",
        "react/set-state-in-effect": "off",
        "react/jsx-props-no-spreading": "off",
        "react/no-deriving-state-in-effects": "off",
    },
});
