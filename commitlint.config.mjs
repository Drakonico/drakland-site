export default {
  extends: ["@commitlint/config-conventional"],
  ignores: [(message) => /^chore\(release\):/m.test(message)],
  rules: {
    "body-max-line-length": [0],
  },
};
