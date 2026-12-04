---
title: "タブ無し検索（Seamless Region Search）"
date: 2026-10-07
summary: "Altを押しながらページの一部をドラッグすると、タブを切り替えずにその場で検索結果が開くブラウザ拡張（Chrome・Edge対応）。APIキーなしですぐ使えます。"
cover: /works/tabless2.png
edge: "https://microsoftedge.microsoft.com/addons/detail/seamless-region-search/kideocmlhcldccihgcdaadhdocdjidog"
url: "https://chromewebstore.google.com/detail/seamless-region-search/ijfanfmkkahbkpnnmelmloddfihfpmkj"
tags: ["ブラウザ拡張", "検索"]
order: 15
press: "窓の杜"
press_url: "https://forest.watch.impress.co.jp/docs/digest/2161796.html"
draft: false
---

読んでいるページを離れずに調べものができるブラウザ拡張です。Alt（MacはOption）を押しながら気になる部分をドラッグすると、その範囲の文字で検索し、結果を小さなウィンドウ（小窓）に表示します。新しいタブは開きません。ChromeウェブストアとMicrosoft Edgeアドオンで公開しています。

![記事を読みながら、横に開いた小窓でGoogleの検索結果を見ているところ](/works/tabless2.png)

## 使い方

Altを押しながら、調べたい言葉をドラッグで囲むだけです。囲んだ文字で検索し、その位置のすぐ横に小窓が開きます。

![記事の中の「ピロティ構造」を赤い枠で囲んでいるところ](/works/tabless2-select.png)

## APIキーなしで、すぐ使える

v0.3からは、Google・Bing・DuckDuckGo・Yahoo! JAPANの検索結果を、そのまま小窓で開くようにしました。インストールしてすぐ、設定なしで使えます。小窓の大きさと位置は覚えておき、次に開くときも同じ場所に出ます。

## 小窓が後ろに隠れても、ボタン1つ

元のページをクリックして小窓が後ろに隠れても、ページ右下の「検索に戻る」ボタンか、Alt＋Shift＋Sですぐ前に出せます。ショートカットキーはChromeの設定で変えられます。

![ページ右下の「検索に戻る」ボタンと、Alt＋Shift＋Sのショートカット](/works/tabless2-recall.png)

## 表示方法も検索エンジンも選べる

小窓で使う検索エンジンは、設定画面で選べます。ページの上に直接結果を重ねて表示したい人向けに、前のバージョンのポップアップ表示も残しました。こちらはBrave Search APIのキーを自分で設定して使います。

![表示方法と検索エンジンを選ぶ設定画面](/works/tabless2-settings.png)

ポップアップ表示では、結果をクリックすると本文を読みやすい形でプレビューでき、ウィンドウを複数開いたままピン留めできます。

![ポップアップの中で記事の本文をプレビューしているところ](/works/tabless-search-preview.png)

## 仕組み

小窓での検索は、選んだ検索エンジンのページを開くだけで、拡張機能から外部へデータを送ることはありません。ポップアップ表示のときだけ、ドラッグした範囲の文字とAPIキーがBrave Search APIに送られます。表示は英語と日本語に対応しています。
