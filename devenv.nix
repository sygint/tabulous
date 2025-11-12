{ pkgs, lib, config, inputs, ... }:

{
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
  scripts.dev.exec = "pnpm run dev";
  scripts.build.exec = "pnpm run build";
  scripts.check.exec = "pnpm run test";

  enterShell = ''
    echo "🚀 Welcome to Tabulous development environment!"
    echo ""
    echo "Available commands:"
    echo "  pnpm install  - Install dependencies"
    echo "  pnpm dev      - Start development server"
    echo "  pnpm build    - Build for production"
    echo "  pnpm test     - Run tests"
    echo "  check         - Run tests (shortcut)"
    echo ""
  '';
}
