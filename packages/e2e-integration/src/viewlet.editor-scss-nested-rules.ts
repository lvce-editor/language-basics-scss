export const name = 'viewlet.editor-scss-nested-rules'

export const test = async ({ expect, FileSystem, Locator, Main, Settings, Workspace }): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/nested.scss`
  await FileSystem.writeFile(
    filePath,
    `.card {
  .title {
    color: red;
  }
  &:hover {
    color: blue;
  }
  margin: 0;
}
`,
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.CssSelectorClass', { hasText: '.title' })).toHaveText('.title')
  await expect(Locator('.Token.CssSelectorClass', { hasText: '.card' })).toHaveText('.card')
  await expect(Locator('.Token.CssPropertyName', { hasText: 'color' })).toHaveCount(2)
  await expect(Locator('.Token.CssPropertyName', { hasText: 'margin' })).toHaveText('margin')
  await expect(Locator('.Token.CssPseudoSelector', { hasText: ':hover' })).toHaveText(':hover')
  await expect(Locator('.Token.Unknown')).toHaveCount(0)
}
