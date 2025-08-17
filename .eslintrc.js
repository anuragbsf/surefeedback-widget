module.exports = {
    "env": {
        "browser": true,
        "es2021": true
    },
    "extends": [
        "eslint:recommended",
        "plugin:vue/essential"
    ],
    "parserOptions": {
        "ecmaVersion": 13,
        "sourceType": "module"
    },
    "plugins": [
        "vue"
    ],
    "rules": {
        "no-unused-vars": "off",
        "no-undef": "off",
        "no-unreachable": "off",
        "vue/multi-word-component-names": "off",
        "vue/no-dupe-keys": "off",
        "no-dupe-keys": "off",
        "vue/no-useless-template-attributes": "off",
        "no-unsafe-optional-chaining": "off",
        "vue/no-mutating-props": "off",
        "vue/require-prop-type-constructor": "off",
        "no-useless-escape": "off",
        "no-useless-catch": "off"
    }
};