# Vercel デプロイ復旧 Intent

- Status: In progress
- Owner: Codex
- Updated: 2026-12-29
- Next action: 修正版を検証し、Vercel Production へ再デプロイする
- Blocker: なし

## Problem

本棚と Hero の変更を含む `7efef1a` は GitHub への push に成功したが、Vercel が Next.js 15.3.5 を脆弱なバージョンとして検出して Production デプロイを拒否した。

## Proposed outcome

Next.js 15 のサポート対象である修正版へ更新し、ローカル検証後に `main` へ push して Production デプロイを成功させる。

## Constraints

- Next.js 15 系の修正版を使用し、Next.js 16 へのメジャー更新は行わない。
- 現在の本棚と Hero の内容を保つ。
- テスト、lint、build を再実行する。
- GitHub の `main` へ push して Vercel の Production デプロイを確認する。
