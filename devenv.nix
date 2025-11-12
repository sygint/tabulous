{ pkgs, lib, config, inputs, ... }:

{
  # https://devenv.sh/basics/
  env.GREET = "Welcome to Tabulous development environment!";

  # https://devenv.sh/packages/
  packages = [
    pkgs.git
    pkgs.pnpm
  ];

  # https://devenv.sh/languages/
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_20;
    pnpm.enable = true;
    pnpm.install.enable = true;
  };

  languages.typescript.enable = true;

  # https://devenv.sh/scripts/
  scripts.hello.exec = "echo $GREET";
  scripts.dev.exec = "pnpm run dev";
  scripts.build.exec = "pnpm run build";
  scripts.test.exec = "pnpm run test";

  enterShell = ''
    echo "🚀 Welcome to Tabulous development environment!"
    echo ""
    echo "Available commands:"
    echo "  pnpm install  - Install dependencies"
    echo "  pnpm dev      - Start development server"
    echo "  pnpm build    - Build for production"
    echo "  pnpm test     - Run tests"
    echo ""
  '';

  # https://devenv.sh/processes/
  # processes.ping.exec = "ping example.com";

  # https://devenv.sh/services/
  # services.postgres.enable = true;

  # https://devenv.sh/pre-commit-hooks/
  # pre-commit.hooks.shellcheck.enable = true;

  # https://devenv.sh/tests/
  # enterTest = ''
  #   echo "Running tests"
  #   git --version | grep "2.42.0"
  # '';
}
