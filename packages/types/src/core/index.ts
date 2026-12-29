import * as React from "react"

export declare namespace Thunkworks {
  type Extend<A = {}, B = {}> = B & Omit<A, keyof B>
  type Filter<K, P = {}> = P extends any ? (K extends keyof P ? Omit<P, K> : P) : P

  type NonUndefined<T> = { [K in keyof T]: T[K] extends undefined ? never : K }[keyof T]
  type FilterUndefined<T> = Pick<T, NonUndefined<T>>

  type Axis = 'x' | 'y'
  type Side = 'top' | 'bottom' | 'left' | 'right'
  type Length = 'height' | 'width'
  type Position = Side | `${Side}-${Placement}`
  type Placement = 'start' | 'center' | 'end'
  type Orientation = 'horizontal' | 'vertical'
  
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  type SizeCompact = 'sm' | 'md' | 'lg'
  type SizeExpanded = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
  
  type Sides = { [K in Side]: number }
  type Coords = { [K in Axis]: number }
  type Dimension = { [K in Length]: number }
  type BaseRect = Coords & Dimension
  type ClientRect = BaseRect & Sides

  type AsProps = { [K in keyof React.JSX.IntrinsicElements]: boolean }
  type TitleElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  type TitleElementAsProps = { [K in TitleElement]: boolean }

  type ContentProps = ContentLeftProps & ContentRightProps
  type ContentLeftProps = { leftContent: React.ReactNode }
  type ContentRightProps = { rightContent: React.ReactNode }

  type Item = { value: string | number; label?: string; disabled?: boolean }
  type ItemParsed = { value: string; label: string; disabled?: boolean }
  type ItemGroup = { group: string; items: (string | Item | ItemGroup)[] }
  type ItemGroupParsed = { group: string; items: (ItemParsed | ItemGroupParsed)[] }

  type LinkItem = { href: string; label: string }
  type LinkItemGroup = { group: string; items: LinkItem[] }

  type ViableRef<T> = React.Ref<T> | undefined
  type ScrollOptions = { behavior?: ScrollBehavior }
  type ScrollPosition = { [K in Axis]: number }
  type ScrollToOptions = ScrollPosition & ScrollOptions
  type ScrollToPosition = { left?: number; top?: number }

  type CodeLanguage = 'bash' | 'html' | 'ts' | 'tsx' | 'js' | 'jsx' | 'json' | 'css' | 'scss' | 'sass'
  type CodeLanguageProps = { [K in CodeLanguage]: boolean }

  type Name = 'first' | 'middle' | 'last'
  type NameObj = { [K in Name]: string }
  type City = { name: string; code: string }
  type State = { name: string; code: string }
  type Location = { city: City; state: State }

  type SxProps = React.CSSProperties
  type SxInlineStyle = { selector: string; style?: SxProps; media?: SxInlineMediaQuery[] }
  type SxInlineMediaQuery = { style: SxProps; query: string }

  type CxValue = CxArray | CxObject | string | undefined
  type CxArray = CxValue[]
  type CxObject = Record<string, any>
  type CxProps<U> = U extends string ? Record<U, string> : Record<string, never>
  type CxPayload<K> = { key: K; index: number; array: K[] }
  type CxFunction = (...cx: CxValue[]) => string
  type CxPrefixer = (cx: string, options?: CxPrefixerOptions) => string
  type CxPrefixerOptions = { prefix?: string; prefixer?: CxPrefixer }

  type ColorLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  type ColorShade = `${ColorLevel}00` | `${ColorLevel}50`
  type ColorTheme<T extends ColorShade> = {
    neutral: Record<T, string>
    red: Record<T, string>
    orange: Record<T, string>
    yellow: Record<T, string>
    green: Record<T, string>
    teal: Record<T, string>
    mint: Record<T, string>
    cyan: Record<T, string>
    blue: Record<T, string>
    indigo: Record<T, string>
    purple: Record<T, string>
    pink: Record<T, string>
    brown: Record<T, string>
  }

  type FactoryName = 
    | 'button' 
    | 'button-group' 
    | 'checkbox' 
    | 'checkbox-group' 
    | 'group'
    | 'label' 
    | 'radio' 
    | 'radio-group' 
    | 'toggle' 
    | 'toggle-group' 
    | 'control' 
    | 'control-group' 
    | 'text' 
    | 'title' 

  type ThemeAccent<T extends string> = `${T}-accent` 

  type ThemeVariants = {
    ['button']: ThemeAccent<'default' | 'outlined' | 'elevated' | 'text'>
    ['button-group']: ThemeAccent<'default' | 'outlined' | 'elevated' | 'text'>
    ['checkbox']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['checkbox-group']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['group']: ThemeAccent<'default' | 'elevated'>
    ['label']: ThemeAccent<'default' | 'elevated'>
    ['radio']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['radio-group']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['toggle']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['toggle-group']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['control']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['control-group']: ThemeAccent<'default' | 'outlined' | 'elevated'>
    ['text']: ThemeAccent<'default' | 'elevated' | 'gradient'>
    ['title']: ThemeAccent<'default' | 'elevated' | 'gradient'>
  }

  type FactoryElements = {
    ['button']: 'root' | 'content' | 'label'
    ['button-group']: 'root'
    ['checkbox']: 'root' | 'labelbox' | 'label'
    ['checkbox-group']: 'root'
    ['group']: 'root'
    ['label']: 'root'
    ['radio']: 'root' | 'labelbox' | 'label'
    ['radio-group']: 'root'
    ['toggle']: 'root' | 'labelbox' | 'label'
    ['toggle-group']: 'root'
    ['control']: 'root' | 'labelbox' | 'label'
    ['control-group']: 'root'
    ['text']: 'root'
    ['title']: 'root'
  }

  type Factory<P extends FactoryPayload> = P
  type FactoryAs<E> = { as: E }
  type FactoryPayload = {
    ref: any
    name: FactoryName
    component: any
    components?: Record<string, any>
    props?: Record<string, any>
  }

  type Components<T> = T extends Record<string, any> ? T : Record<string, never>

  type ElementProps<E, P = {}> = E extends React.ElementType
    ? P & React.ComponentPropsWithoutRef<E>
    : P
  
  type ElementPropsWithRef<E, P = {}> = E extends React.ElementType
    ? P & React.ComponentPropsWithRef<E>
    : P

  type ElementPolymorphicProps<E, P = {}> = E extends React.ElementType
    ? P & React.ComponentPropsWithoutRef<E> & Partial<FactoryAs<E> & {   
      ref: React.ComponentPropsWithRef<E>['ref'] 
    }> : P & Partial<FactoryAs<E>>

  type FactoryProps<Payload extends FactoryPayload> = {
    variant?: ThemeVariants[Payload['name']];
    cx?: FactoryElements[Payload['name']];
    // cx?: CxProps<Payload['cx']>
    // sx?: SxProps
  }

  type StaticProps<Payload extends FactoryPayload> = ElementProps<
    Payload['component'], Payload['props'] & FactoryProps<Payload>
  >

  type StaticRender<Payload extends FactoryPayload> = {
    (props: StaticProps<Payload>, ref: React.ForwardedRef<Payload['ref']>): React.ReactNode
  }

  type StaticComponent<Payload extends FactoryPayload> = Components<Payload['components']> & {
    (props: StaticProps<Payload>): React.ReactNode
    displayName?: string
  }

  type PolymorphicProps<E, Payload extends FactoryPayload> = ElementPolymorphicProps<
    E, Payload['props'] & FactoryProps<Payload>
  >

  type PolymorphicRender<Payload extends FactoryPayload> = {
    (props: PolymorphicProps<Payload['component'], Payload>, ref: React.ForwardedRef<Payload['ref']>): React.ReactNode
  }

  type PolymorphicComponent<Payload extends FactoryPayload> = Components<Payload['components']> & {
    <E = Payload['component']>(props: PolymorphicProps<E, Payload>): React.ReactNode
    displayName?: string
  }

  function noop(): void

  function keys<T extends Record<string, any>>(o: T): (keyof T)[]

  function isNode(input: unknown): input is Node

  function isElement(input: unknown): input is Element

  function isHTMLElement(input: unknown): input is HTMLElement

  function isReactElement(input: unknown): input is React.ReactElement

  function isEmptyObject(o: object): boolean

  function getWindow(node: any): typeof window

  function camelToKebabCase(s: string): string

  function capitalizeString(s: string): string

  type EventCallbackOptions = { preventDefault?: boolean; stopPropagation?: boolean }

  function createEventCallback<T extends HTMLElement, E extends React.SyntheticEvent<T, Event>>(
    handler: (e: E) => void,
    callback: (e: E) => void,
    options?: EventCallbackOptions
  ): (e: E) => void

  function findComponent(
    props: Partial<AsProps>,
    fallback: keyof React.JSX.IntrinsicElements
  ): React.ElementType

  
  // export type UseClassMiddlewareProps = { 
  //   prefixer?: ClassPrefixer 
  //   prefix?: string
  // }

  // export type UseClassMiddlewareReturn = {
  //   merge<K extends string>(current: Record<K, string>, payload?: Partial<Record<K, string>>, prefixer?: ClassPrefixer): Record<K, string>
  // }

  // export function useClassMiddleware(props: UseClassMiddlewareProps): UseClassMiddlewareReturn

  // export type UseClassNamesProps<K extends string> = {
  //   classNames?: Partial<Record<K, string>>
  //   defaultProps: { classNames: Record<K, string> }
  // }

  // export type UseClassNamesReturn<K extends string> = {
  //   css: Record<K, string>
  // }

  // export function useClassNames<K extends string>(props: UseClassNamesProps<K>): UseClassNamesReturn<K>


}

