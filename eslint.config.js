
module.exports = [
    {
        files: ["**/*.js"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",

            globals: {
                require: "readonly",
                module: "readonly",
                process: "readonly",
                console: "readonly",
                describe: "readonly",
                test: "readonly",
                expect: "readonly"
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "eqeqeq": "error",
            "curly": "error",
            "semi": ["error", "always"],
            "quotes": ["error", "double"]
        }
    }
];
