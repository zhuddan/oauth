declare global {

  /**
   * useActionState
   */
  interface ActionState {
    message: string
  }

  /**
   * 错误信息
   */
  interface IError {
    error: string
  }

  /**
   * 页面参数 Record
   */
  interface PagePropsRecord {
    [key: string]: string | string[] | undefined
  }

  /**
   * 页面参数
   */
  interface PageProps<
    P extends PagePropsRecord,
    S extends PagePropsRecord,
  > extends PageParamsProps<P>, PageSearchParamsProps<S> {

  }

  /**
   * 页面参数 Params
   */
  interface PageParamsProps<P extends PagePropsRecord> {
    params?: Promise<P>
  }

  /**
   * 页面参数 SearchParams
   */
  interface PageSearchParamsProps<S extends PagePropsRecord> {
    searchParams?: Promise<S>
  }
}

export {}
