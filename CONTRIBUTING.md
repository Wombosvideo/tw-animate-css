# Contributing to tw-animate-css

Thank you for your interest in contributing to this project! This document outlines the standards and processes we follow to maintain high code quality. Please read these guidelines before submitting pull requests.

## Code Quality Standards

- Write clean, readable, and maintainable code
- Follow the existing code style and architecture
- Include appropriate documentation for new functionality
- Test your changes thoroughly

## Pull Request Process

### Before Creating a PR

1. **Fork the repository** and create your branch from `main`
2. **Check existing issues and PRs** to avoid duplicate work
3. **Discuss major changes** by opening an issue first

### Creating a PR

1. **Keep PRs small and focused** - Address one concern or feature per PR
2. **Thoroughly test** any new functionality
3. **Update documentation** as needed
4. **Ensure all checks pass** - All tests, linters, and CI processes should pass

### PR Description Requirements

- Clearly describe the problem you're solving or feature you're adding
- Explain your approach and reasoning. Link to any relevant resources (if applicable)
- Reference any related issues
- List any breaking changes or migration steps needed

## Review Process

Pull requests require review and approval before merging. During review:

1. Be open to feedback and suggestions
2. Respond to comments in a timely manner
3. Make requested changes or explain why they might not be appropriate
4. Be patient - reviews take time

## Code Style

In general:

- Use consistent indentation and spacing (2 spaces for tabs)
- Follow the naming conventions used throughout the project
- Group related code together
- Keep lines to a reasonable length (usually 80-100 characters)
- Use appropriate whitespace for readability

> [!TIP]
> You can run `pnpm format` to format your code during development. The code will also be formatted before committing.

## Testing

The tests run on the newest patch of every Tailwind CSS 4 minor, which they read from npm at the start of each run, so a new minor joins on its own. Each version is installed into `.cache/tailwind`, apart from the project's own dependencies.

```sh
pnpm build        # the tests read the built files in dist/
pnpm test         # every version
pnpm test 4.2     # one minor, or one exact version such as 4.2.4
```

There are three test files, each run with `node:test`:

- `tests/utilities.test.ts` holds a table of classes and the declarations each one compiles to, with at least one row for every `@utility` and animation in `src/tw-animate.css`. Add a row when you add a utility, or the coverage test fails.
- `tests/slide.test.ts` records what every slide utility compiles to for each kind of value: bare numbers, fractions, theme keys, CSS variables and arbitrary values, and checks that start and end slides follow the nearest `dir`.
- `tests/fixtures.test.ts` scans real repos that use this package with Tailwind's own scanner, checks that every class from this package it finds compiles, and records the CSS per repo.

### Adding a fixture

Add an entry to `tests/fixtures.jsonc`:

- `repo`: the GitHub repo, as `owner/name`.
- `sha`: the full commit to pin.
- `paths`: the folders to scan, such as the component folder and any CSS files that use `@apply`.
- `library`: the headless library those components use, such as Radix UI.
- `stars`: the repo's stars on the day you add it.

Then write its snapshots, as below. The first run downloads the repo's tarball and extracts the listed paths into `.cache/fixtures`.

### Updating snapshots

Snapshots live in `tests/snapshots/<minor>/`, as plain CSS and text with one rule or one class per line, so their diff shows which output moved. When a change to the output is intended, write them again and commit the result with the change:

```sh
pnpm test --update-snapshots
```

A minor without its own snapshots yet is compared with the newest older minor's.

## Commit Guidelines

- Use clear, descriptive commit messages
- Start with the scope of the change (e.g., `feat`, `fix`, `docs`, `chore`, etc.)
- Use a verb in imperative mood (e.g., "Add feature" not "Added feature")
- Mention any related issues that are being closed (`Closes #123`)
- Mention breaking changes that are introduced by this change (`BREAKING CHANGE:`)
- Keep commits focused and logical
- Consider using [Conventional Commits](https://www.conventionalcommits.org/) format

Browse the project's [commit history](https://github.com/Wombosvideo/tw-animate-css/commits/main) for examples.

> [!TIP]
> If you're using Visual Studio Code, you can use the [Conventional Commits extension](https://marketplace.visualstudio.com/items?itemName=vivaxy.vscode-conventional-commits) to help you write commit messages.

## Getting Help

If you have questions about the contribution process or need help with your PR:

- Check the documentation
- Look for similar issues/PRs
- Ask for help on [Discord](https://discord.gg/5PC9sgfeQP)

Thank you for helping improve this project while maintaining our quality standards!
