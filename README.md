# WishPeers

Wishpeers is a p2p app that allows people create a wishlist for their upcoming events like birthdays, weddings etc, and invite their friends to pick items they would like to get the event owner. To remove the burden of not knowing what to gift your friends. It was inspired by Amazon Registry.

## How to run

#### Prerequisites

Node.js 20.19.4 or newer
The pear CLI (install from https://install.pears.com, or prefix pear commands with npx)
Android: Android SDK (API 29+) and NDK, plus JDK 17. Newer JDKs (e.g. 25) fail the native build.
iOS: macOS with Xcode 26.2 or newer. Set LANG=en_US.UTF-8 in your shell, or CocoaPods fails on Ruby 3.4.
An emulator/simulator or a physical device

#### Commands

```
git clone https://github.com/fxola/wish-peers
cd wish-peers
npm install
npm run bundle:bare
npm run ios or npm run android
```
