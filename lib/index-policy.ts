/** 権利確認中の月額実績ページは検索流入があっても公開索引から保留する。 */
export const PROGRAMMATIC_INDEX_EXCEPTIONS = new Set<string>();

export function isProgrammaticIndexException(pathname: string): boolean {
  return PROGRAMMATIC_INDEX_EXCEPTIONS.has(pathname);
}
