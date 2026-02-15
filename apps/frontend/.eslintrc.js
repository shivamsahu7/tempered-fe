export default {
    extends: '../../.eslintrc.js',
    parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
    },
};
