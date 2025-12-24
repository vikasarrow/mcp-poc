
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Presentation
 * 
 */
export type Presentation = $Result.DefaultSelection<Prisma.$PresentationPayload>
/**
 * Model Slide
 * 
 */
export type Slide = $Result.DefaultSelection<Prisma.$SlidePayload>
/**
 * Model SlideHistory
 * 
 */
export type SlideHistory = $Result.DefaultSelection<Prisma.$SlideHistoryPayload>
/**
 * Model DesignGuide
 * 
 */
export type DesignGuide = $Result.DefaultSelection<Prisma.$DesignGuidePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Presentations
 * const presentations = await prisma.presentation.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Presentations
   * const presentations = await prisma.presentation.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.presentation`: Exposes CRUD operations for the **Presentation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Presentations
    * const presentations = await prisma.presentation.findMany()
    * ```
    */
  get presentation(): Prisma.PresentationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.slide`: Exposes CRUD operations for the **Slide** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Slides
    * const slides = await prisma.slide.findMany()
    * ```
    */
  get slide(): Prisma.SlideDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.slideHistory`: Exposes CRUD operations for the **SlideHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SlideHistories
    * const slideHistories = await prisma.slideHistory.findMany()
    * ```
    */
  get slideHistory(): Prisma.SlideHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.designGuide`: Exposes CRUD operations for the **DesignGuide** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DesignGuides
    * const designGuides = await prisma.designGuide.findMany()
    * ```
    */
  get designGuide(): Prisma.DesignGuideDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.9.0
   * Query Engine version: 81e4af48011447c3cc503a190e86995b66d2a28e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Presentation: 'Presentation',
    Slide: 'Slide',
    SlideHistory: 'SlideHistory',
    DesignGuide: 'DesignGuide'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "presentation" | "slide" | "slideHistory" | "designGuide"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Presentation: {
        payload: Prisma.$PresentationPayload<ExtArgs>
        fields: Prisma.PresentationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PresentationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PresentationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          findFirst: {
            args: Prisma.PresentationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PresentationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          findMany: {
            args: Prisma.PresentationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>[]
          }
          create: {
            args: Prisma.PresentationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          createMany: {
            args: Prisma.PresentationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PresentationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>[]
          }
          delete: {
            args: Prisma.PresentationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          update: {
            args: Prisma.PresentationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          deleteMany: {
            args: Prisma.PresentationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PresentationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PresentationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>[]
          }
          upsert: {
            args: Prisma.PresentationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PresentationPayload>
          }
          aggregate: {
            args: Prisma.PresentationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePresentation>
          }
          groupBy: {
            args: Prisma.PresentationGroupByArgs<ExtArgs>
            result: $Utils.Optional<PresentationGroupByOutputType>[]
          }
          count: {
            args: Prisma.PresentationCountArgs<ExtArgs>
            result: $Utils.Optional<PresentationCountAggregateOutputType> | number
          }
        }
      }
      Slide: {
        payload: Prisma.$SlidePayload<ExtArgs>
        fields: Prisma.SlideFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SlideFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SlideFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          findFirst: {
            args: Prisma.SlideFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SlideFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          findMany: {
            args: Prisma.SlideFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>[]
          }
          create: {
            args: Prisma.SlideCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          createMany: {
            args: Prisma.SlideCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SlideCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>[]
          }
          delete: {
            args: Prisma.SlideDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          update: {
            args: Prisma.SlideUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          deleteMany: {
            args: Prisma.SlideDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SlideUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SlideUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>[]
          }
          upsert: {
            args: Prisma.SlideUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          aggregate: {
            args: Prisma.SlideAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSlide>
          }
          groupBy: {
            args: Prisma.SlideGroupByArgs<ExtArgs>
            result: $Utils.Optional<SlideGroupByOutputType>[]
          }
          count: {
            args: Prisma.SlideCountArgs<ExtArgs>
            result: $Utils.Optional<SlideCountAggregateOutputType> | number
          }
        }
      }
      SlideHistory: {
        payload: Prisma.$SlideHistoryPayload<ExtArgs>
        fields: Prisma.SlideHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SlideHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SlideHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          findFirst: {
            args: Prisma.SlideHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SlideHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          findMany: {
            args: Prisma.SlideHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>[]
          }
          create: {
            args: Prisma.SlideHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          createMany: {
            args: Prisma.SlideHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SlideHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>[]
          }
          delete: {
            args: Prisma.SlideHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          update: {
            args: Prisma.SlideHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          deleteMany: {
            args: Prisma.SlideHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SlideHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SlideHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>[]
          }
          upsert: {
            args: Prisma.SlideHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlideHistoryPayload>
          }
          aggregate: {
            args: Prisma.SlideHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSlideHistory>
          }
          groupBy: {
            args: Prisma.SlideHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<SlideHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.SlideHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<SlideHistoryCountAggregateOutputType> | number
          }
        }
      }
      DesignGuide: {
        payload: Prisma.$DesignGuidePayload<ExtArgs>
        fields: Prisma.DesignGuideFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DesignGuideFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DesignGuideFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          findFirst: {
            args: Prisma.DesignGuideFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DesignGuideFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          findMany: {
            args: Prisma.DesignGuideFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>[]
          }
          create: {
            args: Prisma.DesignGuideCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          createMany: {
            args: Prisma.DesignGuideCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DesignGuideCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>[]
          }
          delete: {
            args: Prisma.DesignGuideDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          update: {
            args: Prisma.DesignGuideUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          deleteMany: {
            args: Prisma.DesignGuideDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DesignGuideUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DesignGuideUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>[]
          }
          upsert: {
            args: Prisma.DesignGuideUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignGuidePayload>
          }
          aggregate: {
            args: Prisma.DesignGuideAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDesignGuide>
          }
          groupBy: {
            args: Prisma.DesignGuideGroupByArgs<ExtArgs>
            result: $Utils.Optional<DesignGuideGroupByOutputType>[]
          }
          count: {
            args: Prisma.DesignGuideCountArgs<ExtArgs>
            result: $Utils.Optional<DesignGuideCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    presentation?: PresentationOmit
    slide?: SlideOmit
    slideHistory?: SlideHistoryOmit
    designGuide?: DesignGuideOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PresentationCountOutputType
   */

  export type PresentationCountOutputType = {
    slides: number
    designGuides: number
  }

  export type PresentationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    slides?: boolean | PresentationCountOutputTypeCountSlidesArgs
    designGuides?: boolean | PresentationCountOutputTypeCountDesignGuidesArgs
  }

  // Custom InputTypes
  /**
   * PresentationCountOutputType without action
   */
  export type PresentationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PresentationCountOutputType
     */
    select?: PresentationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PresentationCountOutputType without action
   */
  export type PresentationCountOutputTypeCountSlidesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SlideWhereInput
  }

  /**
   * PresentationCountOutputType without action
   */
  export type PresentationCountOutputTypeCountDesignGuidesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignGuideWhereInput
  }


  /**
   * Count Type SlideCountOutputType
   */

  export type SlideCountOutputType = {
    history: number
  }

  export type SlideCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    history?: boolean | SlideCountOutputTypeCountHistoryArgs
  }

  // Custom InputTypes
  /**
   * SlideCountOutputType without action
   */
  export type SlideCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideCountOutputType
     */
    select?: SlideCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SlideCountOutputType without action
   */
  export type SlideCountOutputTypeCountHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SlideHistoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Presentation
   */

  export type AggregatePresentation = {
    _count: PresentationCountAggregateOutputType | null
    _min: PresentationMinAggregateOutputType | null
    _max: PresentationMaxAggregateOutputType | null
  }

  export type PresentationMinAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    designGuide: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    clientId: string | null
    status: string | null
  }

  export type PresentationMaxAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    designGuide: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    clientId: string | null
    status: string | null
  }

  export type PresentationCountAggregateOutputType = {
    id: number
    title: number
    description: number
    designGuide: number
    createdAt: number
    updatedAt: number
    userId: number
    clientId: number
    status: number
    metadata: number
    _all: number
  }


  export type PresentationMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    designGuide?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    clientId?: true
    status?: true
  }

  export type PresentationMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    designGuide?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    clientId?: true
    status?: true
  }

  export type PresentationCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    designGuide?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    clientId?: true
    status?: true
    metadata?: true
    _all?: true
  }

  export type PresentationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Presentation to aggregate.
     */
    where?: PresentationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Presentations to fetch.
     */
    orderBy?: PresentationOrderByWithRelationInput | PresentationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PresentationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Presentations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Presentations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Presentations
    **/
    _count?: true | PresentationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PresentationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PresentationMaxAggregateInputType
  }

  export type GetPresentationAggregateType<T extends PresentationAggregateArgs> = {
        [P in keyof T & keyof AggregatePresentation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePresentation[P]>
      : GetScalarType<T[P], AggregatePresentation[P]>
  }




  export type PresentationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PresentationWhereInput
    orderBy?: PresentationOrderByWithAggregationInput | PresentationOrderByWithAggregationInput[]
    by: PresentationScalarFieldEnum[] | PresentationScalarFieldEnum
    having?: PresentationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PresentationCountAggregateInputType | true
    _min?: PresentationMinAggregateInputType
    _max?: PresentationMaxAggregateInputType
  }

  export type PresentationGroupByOutputType = {
    id: string
    title: string
    description: string | null
    designGuide: string | null
    createdAt: Date
    updatedAt: Date
    userId: string | null
    clientId: string | null
    status: string
    metadata: JsonValue
    _count: PresentationCountAggregateOutputType | null
    _min: PresentationMinAggregateOutputType | null
    _max: PresentationMaxAggregateOutputType | null
  }

  type GetPresentationGroupByPayload<T extends PresentationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PresentationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PresentationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PresentationGroupByOutputType[P]>
            : GetScalarType<T[P], PresentationGroupByOutputType[P]>
        }
      >
    >


  export type PresentationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    designGuide?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    clientId?: boolean
    status?: boolean
    metadata?: boolean
    slides?: boolean | Presentation$slidesArgs<ExtArgs>
    designGuides?: boolean | Presentation$designGuidesArgs<ExtArgs>
    _count?: boolean | PresentationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["presentation"]>

  export type PresentationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    designGuide?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    clientId?: boolean
    status?: boolean
    metadata?: boolean
  }, ExtArgs["result"]["presentation"]>

  export type PresentationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    designGuide?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    clientId?: boolean
    status?: boolean
    metadata?: boolean
  }, ExtArgs["result"]["presentation"]>

  export type PresentationSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    designGuide?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    clientId?: boolean
    status?: boolean
    metadata?: boolean
  }

  export type PresentationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "designGuide" | "createdAt" | "updatedAt" | "userId" | "clientId" | "status" | "metadata", ExtArgs["result"]["presentation"]>
  export type PresentationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    slides?: boolean | Presentation$slidesArgs<ExtArgs>
    designGuides?: boolean | Presentation$designGuidesArgs<ExtArgs>
    _count?: boolean | PresentationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PresentationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PresentationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PresentationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Presentation"
    objects: {
      slides: Prisma.$SlidePayload<ExtArgs>[]
      designGuides: Prisma.$DesignGuidePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      description: string | null
      designGuide: string | null
      createdAt: Date
      updatedAt: Date
      userId: string | null
      clientId: string | null
      status: string
      metadata: Prisma.JsonValue
    }, ExtArgs["result"]["presentation"]>
    composites: {}
  }

  type PresentationGetPayload<S extends boolean | null | undefined | PresentationDefaultArgs> = $Result.GetResult<Prisma.$PresentationPayload, S>

  type PresentationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PresentationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PresentationCountAggregateInputType | true
    }

  export interface PresentationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Presentation'], meta: { name: 'Presentation' } }
    /**
     * Find zero or one Presentation that matches the filter.
     * @param {PresentationFindUniqueArgs} args - Arguments to find a Presentation
     * @example
     * // Get one Presentation
     * const presentation = await prisma.presentation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PresentationFindUniqueArgs>(args: SelectSubset<T, PresentationFindUniqueArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Presentation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PresentationFindUniqueOrThrowArgs} args - Arguments to find a Presentation
     * @example
     * // Get one Presentation
     * const presentation = await prisma.presentation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PresentationFindUniqueOrThrowArgs>(args: SelectSubset<T, PresentationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Presentation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationFindFirstArgs} args - Arguments to find a Presentation
     * @example
     * // Get one Presentation
     * const presentation = await prisma.presentation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PresentationFindFirstArgs>(args?: SelectSubset<T, PresentationFindFirstArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Presentation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationFindFirstOrThrowArgs} args - Arguments to find a Presentation
     * @example
     * // Get one Presentation
     * const presentation = await prisma.presentation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PresentationFindFirstOrThrowArgs>(args?: SelectSubset<T, PresentationFindFirstOrThrowArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Presentations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Presentations
     * const presentations = await prisma.presentation.findMany()
     * 
     * // Get first 10 Presentations
     * const presentations = await prisma.presentation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const presentationWithIdOnly = await prisma.presentation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PresentationFindManyArgs>(args?: SelectSubset<T, PresentationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Presentation.
     * @param {PresentationCreateArgs} args - Arguments to create a Presentation.
     * @example
     * // Create one Presentation
     * const Presentation = await prisma.presentation.create({
     *   data: {
     *     // ... data to create a Presentation
     *   }
     * })
     * 
     */
    create<T extends PresentationCreateArgs>(args: SelectSubset<T, PresentationCreateArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Presentations.
     * @param {PresentationCreateManyArgs} args - Arguments to create many Presentations.
     * @example
     * // Create many Presentations
     * const presentation = await prisma.presentation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PresentationCreateManyArgs>(args?: SelectSubset<T, PresentationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Presentations and returns the data saved in the database.
     * @param {PresentationCreateManyAndReturnArgs} args - Arguments to create many Presentations.
     * @example
     * // Create many Presentations
     * const presentation = await prisma.presentation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Presentations and only return the `id`
     * const presentationWithIdOnly = await prisma.presentation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PresentationCreateManyAndReturnArgs>(args?: SelectSubset<T, PresentationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Presentation.
     * @param {PresentationDeleteArgs} args - Arguments to delete one Presentation.
     * @example
     * // Delete one Presentation
     * const Presentation = await prisma.presentation.delete({
     *   where: {
     *     // ... filter to delete one Presentation
     *   }
     * })
     * 
     */
    delete<T extends PresentationDeleteArgs>(args: SelectSubset<T, PresentationDeleteArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Presentation.
     * @param {PresentationUpdateArgs} args - Arguments to update one Presentation.
     * @example
     * // Update one Presentation
     * const presentation = await prisma.presentation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PresentationUpdateArgs>(args: SelectSubset<T, PresentationUpdateArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Presentations.
     * @param {PresentationDeleteManyArgs} args - Arguments to filter Presentations to delete.
     * @example
     * // Delete a few Presentations
     * const { count } = await prisma.presentation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PresentationDeleteManyArgs>(args?: SelectSubset<T, PresentationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Presentations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Presentations
     * const presentation = await prisma.presentation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PresentationUpdateManyArgs>(args: SelectSubset<T, PresentationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Presentations and returns the data updated in the database.
     * @param {PresentationUpdateManyAndReturnArgs} args - Arguments to update many Presentations.
     * @example
     * // Update many Presentations
     * const presentation = await prisma.presentation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Presentations and only return the `id`
     * const presentationWithIdOnly = await prisma.presentation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PresentationUpdateManyAndReturnArgs>(args: SelectSubset<T, PresentationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Presentation.
     * @param {PresentationUpsertArgs} args - Arguments to update or create a Presentation.
     * @example
     * // Update or create a Presentation
     * const presentation = await prisma.presentation.upsert({
     *   create: {
     *     // ... data to create a Presentation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Presentation we want to update
     *   }
     * })
     */
    upsert<T extends PresentationUpsertArgs>(args: SelectSubset<T, PresentationUpsertArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Presentations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationCountArgs} args - Arguments to filter Presentations to count.
     * @example
     * // Count the number of Presentations
     * const count = await prisma.presentation.count({
     *   where: {
     *     // ... the filter for the Presentations we want to count
     *   }
     * })
    **/
    count<T extends PresentationCountArgs>(
      args?: Subset<T, PresentationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PresentationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Presentation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PresentationAggregateArgs>(args: Subset<T, PresentationAggregateArgs>): Prisma.PrismaPromise<GetPresentationAggregateType<T>>

    /**
     * Group by Presentation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PresentationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PresentationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PresentationGroupByArgs['orderBy'] }
        : { orderBy?: PresentationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PresentationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPresentationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Presentation model
   */
  readonly fields: PresentationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Presentation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PresentationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    slides<T extends Presentation$slidesArgs<ExtArgs> = {}>(args?: Subset<T, Presentation$slidesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    designGuides<T extends Presentation$designGuidesArgs<ExtArgs> = {}>(args?: Subset<T, Presentation$designGuidesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Presentation model
   */
  interface PresentationFieldRefs {
    readonly id: FieldRef<"Presentation", 'String'>
    readonly title: FieldRef<"Presentation", 'String'>
    readonly description: FieldRef<"Presentation", 'String'>
    readonly designGuide: FieldRef<"Presentation", 'String'>
    readonly createdAt: FieldRef<"Presentation", 'DateTime'>
    readonly updatedAt: FieldRef<"Presentation", 'DateTime'>
    readonly userId: FieldRef<"Presentation", 'String'>
    readonly clientId: FieldRef<"Presentation", 'String'>
    readonly status: FieldRef<"Presentation", 'String'>
    readonly metadata: FieldRef<"Presentation", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * Presentation findUnique
   */
  export type PresentationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter, which Presentation to fetch.
     */
    where: PresentationWhereUniqueInput
  }

  /**
   * Presentation findUniqueOrThrow
   */
  export type PresentationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter, which Presentation to fetch.
     */
    where: PresentationWhereUniqueInput
  }

  /**
   * Presentation findFirst
   */
  export type PresentationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter, which Presentation to fetch.
     */
    where?: PresentationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Presentations to fetch.
     */
    orderBy?: PresentationOrderByWithRelationInput | PresentationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Presentations.
     */
    cursor?: PresentationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Presentations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Presentations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Presentations.
     */
    distinct?: PresentationScalarFieldEnum | PresentationScalarFieldEnum[]
  }

  /**
   * Presentation findFirstOrThrow
   */
  export type PresentationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter, which Presentation to fetch.
     */
    where?: PresentationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Presentations to fetch.
     */
    orderBy?: PresentationOrderByWithRelationInput | PresentationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Presentations.
     */
    cursor?: PresentationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Presentations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Presentations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Presentations.
     */
    distinct?: PresentationScalarFieldEnum | PresentationScalarFieldEnum[]
  }

  /**
   * Presentation findMany
   */
  export type PresentationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter, which Presentations to fetch.
     */
    where?: PresentationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Presentations to fetch.
     */
    orderBy?: PresentationOrderByWithRelationInput | PresentationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Presentations.
     */
    cursor?: PresentationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Presentations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Presentations.
     */
    skip?: number
    distinct?: PresentationScalarFieldEnum | PresentationScalarFieldEnum[]
  }

  /**
   * Presentation create
   */
  export type PresentationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * The data needed to create a Presentation.
     */
    data: XOR<PresentationCreateInput, PresentationUncheckedCreateInput>
  }

  /**
   * Presentation createMany
   */
  export type PresentationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Presentations.
     */
    data: PresentationCreateManyInput | PresentationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Presentation createManyAndReturn
   */
  export type PresentationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * The data used to create many Presentations.
     */
    data: PresentationCreateManyInput | PresentationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Presentation update
   */
  export type PresentationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * The data needed to update a Presentation.
     */
    data: XOR<PresentationUpdateInput, PresentationUncheckedUpdateInput>
    /**
     * Choose, which Presentation to update.
     */
    where: PresentationWhereUniqueInput
  }

  /**
   * Presentation updateMany
   */
  export type PresentationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Presentations.
     */
    data: XOR<PresentationUpdateManyMutationInput, PresentationUncheckedUpdateManyInput>
    /**
     * Filter which Presentations to update
     */
    where?: PresentationWhereInput
    /**
     * Limit how many Presentations to update.
     */
    limit?: number
  }

  /**
   * Presentation updateManyAndReturn
   */
  export type PresentationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * The data used to update Presentations.
     */
    data: XOR<PresentationUpdateManyMutationInput, PresentationUncheckedUpdateManyInput>
    /**
     * Filter which Presentations to update
     */
    where?: PresentationWhereInput
    /**
     * Limit how many Presentations to update.
     */
    limit?: number
  }

  /**
   * Presentation upsert
   */
  export type PresentationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * The filter to search for the Presentation to update in case it exists.
     */
    where: PresentationWhereUniqueInput
    /**
     * In case the Presentation found by the `where` argument doesn't exist, create a new Presentation with this data.
     */
    create: XOR<PresentationCreateInput, PresentationUncheckedCreateInput>
    /**
     * In case the Presentation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PresentationUpdateInput, PresentationUncheckedUpdateInput>
  }

  /**
   * Presentation delete
   */
  export type PresentationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
    /**
     * Filter which Presentation to delete.
     */
    where: PresentationWhereUniqueInput
  }

  /**
   * Presentation deleteMany
   */
  export type PresentationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Presentations to delete
     */
    where?: PresentationWhereInput
    /**
     * Limit how many Presentations to delete.
     */
    limit?: number
  }

  /**
   * Presentation.slides
   */
  export type Presentation$slidesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    where?: SlideWhereInput
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    cursor?: SlideWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Presentation.designGuides
   */
  export type Presentation$designGuidesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    where?: DesignGuideWhereInput
    orderBy?: DesignGuideOrderByWithRelationInput | DesignGuideOrderByWithRelationInput[]
    cursor?: DesignGuideWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DesignGuideScalarFieldEnum | DesignGuideScalarFieldEnum[]
  }

  /**
   * Presentation without action
   */
  export type PresentationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Presentation
     */
    select?: PresentationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Presentation
     */
    omit?: PresentationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PresentationInclude<ExtArgs> | null
  }


  /**
   * Model Slide
   */

  export type AggregateSlide = {
    _count: SlideCountAggregateOutputType | null
    _avg: SlideAvgAggregateOutputType | null
    _sum: SlideSumAggregateOutputType | null
    _min: SlideMinAggregateOutputType | null
    _max: SlideMaxAggregateOutputType | null
  }

  export type SlideAvgAggregateOutputType = {
    slideOrder: number | null
    version: number | null
  }

  export type SlideSumAggregateOutputType = {
    slideOrder: number | null
    version: number | null
  }

  export type SlideMinAggregateOutputType = {
    id: string | null
    presentationId: string | null
    slideOrder: number | null
    htmlContent: string | null
    markdownSource: string | null
    version: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SlideMaxAggregateOutputType = {
    id: string | null
    presentationId: string | null
    slideOrder: number | null
    htmlContent: string | null
    markdownSource: string | null
    version: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SlideCountAggregateOutputType = {
    id: number
    presentationId: number
    slideOrder: number
    htmlContent: number
    markdownSource: number
    metadata: number
    version: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SlideAvgAggregateInputType = {
    slideOrder?: true
    version?: true
  }

  export type SlideSumAggregateInputType = {
    slideOrder?: true
    version?: true
  }

  export type SlideMinAggregateInputType = {
    id?: true
    presentationId?: true
    slideOrder?: true
    htmlContent?: true
    markdownSource?: true
    version?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SlideMaxAggregateInputType = {
    id?: true
    presentationId?: true
    slideOrder?: true
    htmlContent?: true
    markdownSource?: true
    version?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SlideCountAggregateInputType = {
    id?: true
    presentationId?: true
    slideOrder?: true
    htmlContent?: true
    markdownSource?: true
    metadata?: true
    version?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SlideAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Slide to aggregate.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Slides
    **/
    _count?: true | SlideCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SlideAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SlideSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SlideMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SlideMaxAggregateInputType
  }

  export type GetSlideAggregateType<T extends SlideAggregateArgs> = {
        [P in keyof T & keyof AggregateSlide]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSlide[P]>
      : GetScalarType<T[P], AggregateSlide[P]>
  }




  export type SlideGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SlideWhereInput
    orderBy?: SlideOrderByWithAggregationInput | SlideOrderByWithAggregationInput[]
    by: SlideScalarFieldEnum[] | SlideScalarFieldEnum
    having?: SlideScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SlideCountAggregateInputType | true
    _avg?: SlideAvgAggregateInputType
    _sum?: SlideSumAggregateInputType
    _min?: SlideMinAggregateInputType
    _max?: SlideMaxAggregateInputType
  }

  export type SlideGroupByOutputType = {
    id: string
    presentationId: string
    slideOrder: number
    htmlContent: string
    markdownSource: string | null
    metadata: JsonValue
    version: number
    createdAt: Date
    updatedAt: Date
    _count: SlideCountAggregateOutputType | null
    _avg: SlideAvgAggregateOutputType | null
    _sum: SlideSumAggregateOutputType | null
    _min: SlideMinAggregateOutputType | null
    _max: SlideMaxAggregateOutputType | null
  }

  type GetSlideGroupByPayload<T extends SlideGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SlideGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SlideGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SlideGroupByOutputType[P]>
            : GetScalarType<T[P], SlideGroupByOutputType[P]>
        }
      >
    >


  export type SlideSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    slideOrder?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
    history?: boolean | Slide$historyArgs<ExtArgs>
    _count?: boolean | SlideCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slide"]>

  export type SlideSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    slideOrder?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slide"]>

  export type SlideSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    slideOrder?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slide"]>

  export type SlideSelectScalar = {
    id?: boolean
    presentationId?: boolean
    slideOrder?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SlideOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "presentationId" | "slideOrder" | "htmlContent" | "markdownSource" | "metadata" | "version" | "createdAt" | "updatedAt", ExtArgs["result"]["slide"]>
  export type SlideInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
    history?: boolean | Slide$historyArgs<ExtArgs>
    _count?: boolean | SlideCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SlideIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }
  export type SlideIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }

  export type $SlidePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Slide"
    objects: {
      presentation: Prisma.$PresentationPayload<ExtArgs>
      history: Prisma.$SlideHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      presentationId: string
      slideOrder: number
      htmlContent: string
      markdownSource: string | null
      metadata: Prisma.JsonValue
      version: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["slide"]>
    composites: {}
  }

  type SlideGetPayload<S extends boolean | null | undefined | SlideDefaultArgs> = $Result.GetResult<Prisma.$SlidePayload, S>

  type SlideCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SlideFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SlideCountAggregateInputType | true
    }

  export interface SlideDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Slide'], meta: { name: 'Slide' } }
    /**
     * Find zero or one Slide that matches the filter.
     * @param {SlideFindUniqueArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SlideFindUniqueArgs>(args: SelectSubset<T, SlideFindUniqueArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Slide that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SlideFindUniqueOrThrowArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SlideFindUniqueOrThrowArgs>(args: SelectSubset<T, SlideFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Slide that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindFirstArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SlideFindFirstArgs>(args?: SelectSubset<T, SlideFindFirstArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Slide that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindFirstOrThrowArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SlideFindFirstOrThrowArgs>(args?: SelectSubset<T, SlideFindFirstOrThrowArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Slides that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Slides
     * const slides = await prisma.slide.findMany()
     * 
     * // Get first 10 Slides
     * const slides = await prisma.slide.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const slideWithIdOnly = await prisma.slide.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SlideFindManyArgs>(args?: SelectSubset<T, SlideFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Slide.
     * @param {SlideCreateArgs} args - Arguments to create a Slide.
     * @example
     * // Create one Slide
     * const Slide = await prisma.slide.create({
     *   data: {
     *     // ... data to create a Slide
     *   }
     * })
     * 
     */
    create<T extends SlideCreateArgs>(args: SelectSubset<T, SlideCreateArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Slides.
     * @param {SlideCreateManyArgs} args - Arguments to create many Slides.
     * @example
     * // Create many Slides
     * const slide = await prisma.slide.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SlideCreateManyArgs>(args?: SelectSubset<T, SlideCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Slides and returns the data saved in the database.
     * @param {SlideCreateManyAndReturnArgs} args - Arguments to create many Slides.
     * @example
     * // Create many Slides
     * const slide = await prisma.slide.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Slides and only return the `id`
     * const slideWithIdOnly = await prisma.slide.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SlideCreateManyAndReturnArgs>(args?: SelectSubset<T, SlideCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Slide.
     * @param {SlideDeleteArgs} args - Arguments to delete one Slide.
     * @example
     * // Delete one Slide
     * const Slide = await prisma.slide.delete({
     *   where: {
     *     // ... filter to delete one Slide
     *   }
     * })
     * 
     */
    delete<T extends SlideDeleteArgs>(args: SelectSubset<T, SlideDeleteArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Slide.
     * @param {SlideUpdateArgs} args - Arguments to update one Slide.
     * @example
     * // Update one Slide
     * const slide = await prisma.slide.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SlideUpdateArgs>(args: SelectSubset<T, SlideUpdateArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Slides.
     * @param {SlideDeleteManyArgs} args - Arguments to filter Slides to delete.
     * @example
     * // Delete a few Slides
     * const { count } = await prisma.slide.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SlideDeleteManyArgs>(args?: SelectSubset<T, SlideDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Slides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Slides
     * const slide = await prisma.slide.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SlideUpdateManyArgs>(args: SelectSubset<T, SlideUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Slides and returns the data updated in the database.
     * @param {SlideUpdateManyAndReturnArgs} args - Arguments to update many Slides.
     * @example
     * // Update many Slides
     * const slide = await prisma.slide.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Slides and only return the `id`
     * const slideWithIdOnly = await prisma.slide.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SlideUpdateManyAndReturnArgs>(args: SelectSubset<T, SlideUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Slide.
     * @param {SlideUpsertArgs} args - Arguments to update or create a Slide.
     * @example
     * // Update or create a Slide
     * const slide = await prisma.slide.upsert({
     *   create: {
     *     // ... data to create a Slide
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Slide we want to update
     *   }
     * })
     */
    upsert<T extends SlideUpsertArgs>(args: SelectSubset<T, SlideUpsertArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Slides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideCountArgs} args - Arguments to filter Slides to count.
     * @example
     * // Count the number of Slides
     * const count = await prisma.slide.count({
     *   where: {
     *     // ... the filter for the Slides we want to count
     *   }
     * })
    **/
    count<T extends SlideCountArgs>(
      args?: Subset<T, SlideCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SlideCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Slide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SlideAggregateArgs>(args: Subset<T, SlideAggregateArgs>): Prisma.PrismaPromise<GetSlideAggregateType<T>>

    /**
     * Group by Slide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SlideGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SlideGroupByArgs['orderBy'] }
        : { orderBy?: SlideGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SlideGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSlideGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Slide model
   */
  readonly fields: SlideFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Slide.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SlideClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    presentation<T extends PresentationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PresentationDefaultArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    history<T extends Slide$historyArgs<ExtArgs> = {}>(args?: Subset<T, Slide$historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Slide model
   */
  interface SlideFieldRefs {
    readonly id: FieldRef<"Slide", 'String'>
    readonly presentationId: FieldRef<"Slide", 'String'>
    readonly slideOrder: FieldRef<"Slide", 'Int'>
    readonly htmlContent: FieldRef<"Slide", 'String'>
    readonly markdownSource: FieldRef<"Slide", 'String'>
    readonly metadata: FieldRef<"Slide", 'Json'>
    readonly version: FieldRef<"Slide", 'Int'>
    readonly createdAt: FieldRef<"Slide", 'DateTime'>
    readonly updatedAt: FieldRef<"Slide", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Slide findUnique
   */
  export type SlideFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide findUniqueOrThrow
   */
  export type SlideFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide findFirst
   */
  export type SlideFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Slides.
     */
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide findFirstOrThrow
   */
  export type SlideFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Slides.
     */
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide findMany
   */
  export type SlideFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter, which Slides to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide create
   */
  export type SlideCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * The data needed to create a Slide.
     */
    data: XOR<SlideCreateInput, SlideUncheckedCreateInput>
  }

  /**
   * Slide createMany
   */
  export type SlideCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Slides.
     */
    data: SlideCreateManyInput | SlideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Slide createManyAndReturn
   */
  export type SlideCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * The data used to create many Slides.
     */
    data: SlideCreateManyInput | SlideCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Slide update
   */
  export type SlideUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * The data needed to update a Slide.
     */
    data: XOR<SlideUpdateInput, SlideUncheckedUpdateInput>
    /**
     * Choose, which Slide to update.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide updateMany
   */
  export type SlideUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Slides.
     */
    data: XOR<SlideUpdateManyMutationInput, SlideUncheckedUpdateManyInput>
    /**
     * Filter which Slides to update
     */
    where?: SlideWhereInput
    /**
     * Limit how many Slides to update.
     */
    limit?: number
  }

  /**
   * Slide updateManyAndReturn
   */
  export type SlideUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * The data used to update Slides.
     */
    data: XOR<SlideUpdateManyMutationInput, SlideUncheckedUpdateManyInput>
    /**
     * Filter which Slides to update
     */
    where?: SlideWhereInput
    /**
     * Limit how many Slides to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Slide upsert
   */
  export type SlideUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * The filter to search for the Slide to update in case it exists.
     */
    where: SlideWhereUniqueInput
    /**
     * In case the Slide found by the `where` argument doesn't exist, create a new Slide with this data.
     */
    create: XOR<SlideCreateInput, SlideUncheckedCreateInput>
    /**
     * In case the Slide was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SlideUpdateInput, SlideUncheckedUpdateInput>
  }

  /**
   * Slide delete
   */
  export type SlideDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
    /**
     * Filter which Slide to delete.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide deleteMany
   */
  export type SlideDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Slides to delete
     */
    where?: SlideWhereInput
    /**
     * Limit how many Slides to delete.
     */
    limit?: number
  }

  /**
   * Slide.history
   */
  export type Slide$historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    where?: SlideHistoryWhereInput
    orderBy?: SlideHistoryOrderByWithRelationInput | SlideHistoryOrderByWithRelationInput[]
    cursor?: SlideHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SlideHistoryScalarFieldEnum | SlideHistoryScalarFieldEnum[]
  }

  /**
   * Slide without action
   */
  export type SlideDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Slide
     */
    omit?: SlideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideInclude<ExtArgs> | null
  }


  /**
   * Model SlideHistory
   */

  export type AggregateSlideHistory = {
    _count: SlideHistoryCountAggregateOutputType | null
    _avg: SlideHistoryAvgAggregateOutputType | null
    _sum: SlideHistorySumAggregateOutputType | null
    _min: SlideHistoryMinAggregateOutputType | null
    _max: SlideHistoryMaxAggregateOutputType | null
  }

  export type SlideHistoryAvgAggregateOutputType = {
    version: number | null
  }

  export type SlideHistorySumAggregateOutputType = {
    version: number | null
  }

  export type SlideHistoryMinAggregateOutputType = {
    id: string | null
    slideId: string | null
    htmlContent: string | null
    markdownSource: string | null
    version: number | null
    createdAt: Date | null
    createdBy: string | null
    changeSummary: string | null
  }

  export type SlideHistoryMaxAggregateOutputType = {
    id: string | null
    slideId: string | null
    htmlContent: string | null
    markdownSource: string | null
    version: number | null
    createdAt: Date | null
    createdBy: string | null
    changeSummary: string | null
  }

  export type SlideHistoryCountAggregateOutputType = {
    id: number
    slideId: number
    htmlContent: number
    markdownSource: number
    metadata: number
    version: number
    createdAt: number
    createdBy: number
    changeSummary: number
    _all: number
  }


  export type SlideHistoryAvgAggregateInputType = {
    version?: true
  }

  export type SlideHistorySumAggregateInputType = {
    version?: true
  }

  export type SlideHistoryMinAggregateInputType = {
    id?: true
    slideId?: true
    htmlContent?: true
    markdownSource?: true
    version?: true
    createdAt?: true
    createdBy?: true
    changeSummary?: true
  }

  export type SlideHistoryMaxAggregateInputType = {
    id?: true
    slideId?: true
    htmlContent?: true
    markdownSource?: true
    version?: true
    createdAt?: true
    createdBy?: true
    changeSummary?: true
  }

  export type SlideHistoryCountAggregateInputType = {
    id?: true
    slideId?: true
    htmlContent?: true
    markdownSource?: true
    metadata?: true
    version?: true
    createdAt?: true
    createdBy?: true
    changeSummary?: true
    _all?: true
  }

  export type SlideHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SlideHistory to aggregate.
     */
    where?: SlideHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SlideHistories to fetch.
     */
    orderBy?: SlideHistoryOrderByWithRelationInput | SlideHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SlideHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SlideHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SlideHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SlideHistories
    **/
    _count?: true | SlideHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SlideHistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SlideHistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SlideHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SlideHistoryMaxAggregateInputType
  }

  export type GetSlideHistoryAggregateType<T extends SlideHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateSlideHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSlideHistory[P]>
      : GetScalarType<T[P], AggregateSlideHistory[P]>
  }




  export type SlideHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SlideHistoryWhereInput
    orderBy?: SlideHistoryOrderByWithAggregationInput | SlideHistoryOrderByWithAggregationInput[]
    by: SlideHistoryScalarFieldEnum[] | SlideHistoryScalarFieldEnum
    having?: SlideHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SlideHistoryCountAggregateInputType | true
    _avg?: SlideHistoryAvgAggregateInputType
    _sum?: SlideHistorySumAggregateInputType
    _min?: SlideHistoryMinAggregateInputType
    _max?: SlideHistoryMaxAggregateInputType
  }

  export type SlideHistoryGroupByOutputType = {
    id: string
    slideId: string
    htmlContent: string
    markdownSource: string | null
    metadata: JsonValue
    version: number
    createdAt: Date
    createdBy: string | null
    changeSummary: string | null
    _count: SlideHistoryCountAggregateOutputType | null
    _avg: SlideHistoryAvgAggregateOutputType | null
    _sum: SlideHistorySumAggregateOutputType | null
    _min: SlideHistoryMinAggregateOutputType | null
    _max: SlideHistoryMaxAggregateOutputType | null
  }

  type GetSlideHistoryGroupByPayload<T extends SlideHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SlideHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SlideHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SlideHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], SlideHistoryGroupByOutputType[P]>
        }
      >
    >


  export type SlideHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slideId?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    createdBy?: boolean
    changeSummary?: boolean
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slideHistory"]>

  export type SlideHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slideId?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    createdBy?: boolean
    changeSummary?: boolean
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slideHistory"]>

  export type SlideHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slideId?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    createdBy?: boolean
    changeSummary?: boolean
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["slideHistory"]>

  export type SlideHistorySelectScalar = {
    id?: boolean
    slideId?: boolean
    htmlContent?: boolean
    markdownSource?: boolean
    metadata?: boolean
    version?: boolean
    createdAt?: boolean
    createdBy?: boolean
    changeSummary?: boolean
  }

  export type SlideHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slideId" | "htmlContent" | "markdownSource" | "metadata" | "version" | "createdAt" | "createdBy" | "changeSummary", ExtArgs["result"]["slideHistory"]>
  export type SlideHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }
  export type SlideHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }
  export type SlideHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    slide?: boolean | SlideDefaultArgs<ExtArgs>
  }

  export type $SlideHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SlideHistory"
    objects: {
      slide: Prisma.$SlidePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slideId: string
      htmlContent: string
      markdownSource: string | null
      metadata: Prisma.JsonValue
      version: number
      createdAt: Date
      createdBy: string | null
      changeSummary: string | null
    }, ExtArgs["result"]["slideHistory"]>
    composites: {}
  }

  type SlideHistoryGetPayload<S extends boolean | null | undefined | SlideHistoryDefaultArgs> = $Result.GetResult<Prisma.$SlideHistoryPayload, S>

  type SlideHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SlideHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SlideHistoryCountAggregateInputType | true
    }

  export interface SlideHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SlideHistory'], meta: { name: 'SlideHistory' } }
    /**
     * Find zero or one SlideHistory that matches the filter.
     * @param {SlideHistoryFindUniqueArgs} args - Arguments to find a SlideHistory
     * @example
     * // Get one SlideHistory
     * const slideHistory = await prisma.slideHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SlideHistoryFindUniqueArgs>(args: SelectSubset<T, SlideHistoryFindUniqueArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SlideHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SlideHistoryFindUniqueOrThrowArgs} args - Arguments to find a SlideHistory
     * @example
     * // Get one SlideHistory
     * const slideHistory = await prisma.slideHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SlideHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, SlideHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SlideHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryFindFirstArgs} args - Arguments to find a SlideHistory
     * @example
     * // Get one SlideHistory
     * const slideHistory = await prisma.slideHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SlideHistoryFindFirstArgs>(args?: SelectSubset<T, SlideHistoryFindFirstArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SlideHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryFindFirstOrThrowArgs} args - Arguments to find a SlideHistory
     * @example
     * // Get one SlideHistory
     * const slideHistory = await prisma.slideHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SlideHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, SlideHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SlideHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SlideHistories
     * const slideHistories = await prisma.slideHistory.findMany()
     * 
     * // Get first 10 SlideHistories
     * const slideHistories = await prisma.slideHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const slideHistoryWithIdOnly = await prisma.slideHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SlideHistoryFindManyArgs>(args?: SelectSubset<T, SlideHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SlideHistory.
     * @param {SlideHistoryCreateArgs} args - Arguments to create a SlideHistory.
     * @example
     * // Create one SlideHistory
     * const SlideHistory = await prisma.slideHistory.create({
     *   data: {
     *     // ... data to create a SlideHistory
     *   }
     * })
     * 
     */
    create<T extends SlideHistoryCreateArgs>(args: SelectSubset<T, SlideHistoryCreateArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SlideHistories.
     * @param {SlideHistoryCreateManyArgs} args - Arguments to create many SlideHistories.
     * @example
     * // Create many SlideHistories
     * const slideHistory = await prisma.slideHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SlideHistoryCreateManyArgs>(args?: SelectSubset<T, SlideHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SlideHistories and returns the data saved in the database.
     * @param {SlideHistoryCreateManyAndReturnArgs} args - Arguments to create many SlideHistories.
     * @example
     * // Create many SlideHistories
     * const slideHistory = await prisma.slideHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SlideHistories and only return the `id`
     * const slideHistoryWithIdOnly = await prisma.slideHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SlideHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, SlideHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SlideHistory.
     * @param {SlideHistoryDeleteArgs} args - Arguments to delete one SlideHistory.
     * @example
     * // Delete one SlideHistory
     * const SlideHistory = await prisma.slideHistory.delete({
     *   where: {
     *     // ... filter to delete one SlideHistory
     *   }
     * })
     * 
     */
    delete<T extends SlideHistoryDeleteArgs>(args: SelectSubset<T, SlideHistoryDeleteArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SlideHistory.
     * @param {SlideHistoryUpdateArgs} args - Arguments to update one SlideHistory.
     * @example
     * // Update one SlideHistory
     * const slideHistory = await prisma.slideHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SlideHistoryUpdateArgs>(args: SelectSubset<T, SlideHistoryUpdateArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SlideHistories.
     * @param {SlideHistoryDeleteManyArgs} args - Arguments to filter SlideHistories to delete.
     * @example
     * // Delete a few SlideHistories
     * const { count } = await prisma.slideHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SlideHistoryDeleteManyArgs>(args?: SelectSubset<T, SlideHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SlideHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SlideHistories
     * const slideHistory = await prisma.slideHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SlideHistoryUpdateManyArgs>(args: SelectSubset<T, SlideHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SlideHistories and returns the data updated in the database.
     * @param {SlideHistoryUpdateManyAndReturnArgs} args - Arguments to update many SlideHistories.
     * @example
     * // Update many SlideHistories
     * const slideHistory = await prisma.slideHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SlideHistories and only return the `id`
     * const slideHistoryWithIdOnly = await prisma.slideHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SlideHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, SlideHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SlideHistory.
     * @param {SlideHistoryUpsertArgs} args - Arguments to update or create a SlideHistory.
     * @example
     * // Update or create a SlideHistory
     * const slideHistory = await prisma.slideHistory.upsert({
     *   create: {
     *     // ... data to create a SlideHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SlideHistory we want to update
     *   }
     * })
     */
    upsert<T extends SlideHistoryUpsertArgs>(args: SelectSubset<T, SlideHistoryUpsertArgs<ExtArgs>>): Prisma__SlideHistoryClient<$Result.GetResult<Prisma.$SlideHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SlideHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryCountArgs} args - Arguments to filter SlideHistories to count.
     * @example
     * // Count the number of SlideHistories
     * const count = await prisma.slideHistory.count({
     *   where: {
     *     // ... the filter for the SlideHistories we want to count
     *   }
     * })
    **/
    count<T extends SlideHistoryCountArgs>(
      args?: Subset<T, SlideHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SlideHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SlideHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SlideHistoryAggregateArgs>(args: Subset<T, SlideHistoryAggregateArgs>): Prisma.PrismaPromise<GetSlideHistoryAggregateType<T>>

    /**
     * Group by SlideHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SlideHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SlideHistoryGroupByArgs['orderBy'] }
        : { orderBy?: SlideHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SlideHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSlideHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SlideHistory model
   */
  readonly fields: SlideHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SlideHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SlideHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    slide<T extends SlideDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SlideDefaultArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SlideHistory model
   */
  interface SlideHistoryFieldRefs {
    readonly id: FieldRef<"SlideHistory", 'String'>
    readonly slideId: FieldRef<"SlideHistory", 'String'>
    readonly htmlContent: FieldRef<"SlideHistory", 'String'>
    readonly markdownSource: FieldRef<"SlideHistory", 'String'>
    readonly metadata: FieldRef<"SlideHistory", 'Json'>
    readonly version: FieldRef<"SlideHistory", 'Int'>
    readonly createdAt: FieldRef<"SlideHistory", 'DateTime'>
    readonly createdBy: FieldRef<"SlideHistory", 'String'>
    readonly changeSummary: FieldRef<"SlideHistory", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SlideHistory findUnique
   */
  export type SlideHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter, which SlideHistory to fetch.
     */
    where: SlideHistoryWhereUniqueInput
  }

  /**
   * SlideHistory findUniqueOrThrow
   */
  export type SlideHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter, which SlideHistory to fetch.
     */
    where: SlideHistoryWhereUniqueInput
  }

  /**
   * SlideHistory findFirst
   */
  export type SlideHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter, which SlideHistory to fetch.
     */
    where?: SlideHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SlideHistories to fetch.
     */
    orderBy?: SlideHistoryOrderByWithRelationInput | SlideHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SlideHistories.
     */
    cursor?: SlideHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SlideHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SlideHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SlideHistories.
     */
    distinct?: SlideHistoryScalarFieldEnum | SlideHistoryScalarFieldEnum[]
  }

  /**
   * SlideHistory findFirstOrThrow
   */
  export type SlideHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter, which SlideHistory to fetch.
     */
    where?: SlideHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SlideHistories to fetch.
     */
    orderBy?: SlideHistoryOrderByWithRelationInput | SlideHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SlideHistories.
     */
    cursor?: SlideHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SlideHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SlideHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SlideHistories.
     */
    distinct?: SlideHistoryScalarFieldEnum | SlideHistoryScalarFieldEnum[]
  }

  /**
   * SlideHistory findMany
   */
  export type SlideHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter, which SlideHistories to fetch.
     */
    where?: SlideHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SlideHistories to fetch.
     */
    orderBy?: SlideHistoryOrderByWithRelationInput | SlideHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SlideHistories.
     */
    cursor?: SlideHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SlideHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SlideHistories.
     */
    skip?: number
    distinct?: SlideHistoryScalarFieldEnum | SlideHistoryScalarFieldEnum[]
  }

  /**
   * SlideHistory create
   */
  export type SlideHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a SlideHistory.
     */
    data: XOR<SlideHistoryCreateInput, SlideHistoryUncheckedCreateInput>
  }

  /**
   * SlideHistory createMany
   */
  export type SlideHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SlideHistories.
     */
    data: SlideHistoryCreateManyInput | SlideHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SlideHistory createManyAndReturn
   */
  export type SlideHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many SlideHistories.
     */
    data: SlideHistoryCreateManyInput | SlideHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SlideHistory update
   */
  export type SlideHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a SlideHistory.
     */
    data: XOR<SlideHistoryUpdateInput, SlideHistoryUncheckedUpdateInput>
    /**
     * Choose, which SlideHistory to update.
     */
    where: SlideHistoryWhereUniqueInput
  }

  /**
   * SlideHistory updateMany
   */
  export type SlideHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SlideHistories.
     */
    data: XOR<SlideHistoryUpdateManyMutationInput, SlideHistoryUncheckedUpdateManyInput>
    /**
     * Filter which SlideHistories to update
     */
    where?: SlideHistoryWhereInput
    /**
     * Limit how many SlideHistories to update.
     */
    limit?: number
  }

  /**
   * SlideHistory updateManyAndReturn
   */
  export type SlideHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * The data used to update SlideHistories.
     */
    data: XOR<SlideHistoryUpdateManyMutationInput, SlideHistoryUncheckedUpdateManyInput>
    /**
     * Filter which SlideHistories to update
     */
    where?: SlideHistoryWhereInput
    /**
     * Limit how many SlideHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SlideHistory upsert
   */
  export type SlideHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the SlideHistory to update in case it exists.
     */
    where: SlideHistoryWhereUniqueInput
    /**
     * In case the SlideHistory found by the `where` argument doesn't exist, create a new SlideHistory with this data.
     */
    create: XOR<SlideHistoryCreateInput, SlideHistoryUncheckedCreateInput>
    /**
     * In case the SlideHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SlideHistoryUpdateInput, SlideHistoryUncheckedUpdateInput>
  }

  /**
   * SlideHistory delete
   */
  export type SlideHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
    /**
     * Filter which SlideHistory to delete.
     */
    where: SlideHistoryWhereUniqueInput
  }

  /**
   * SlideHistory deleteMany
   */
  export type SlideHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SlideHistories to delete
     */
    where?: SlideHistoryWhereInput
    /**
     * Limit how many SlideHistories to delete.
     */
    limit?: number
  }

  /**
   * SlideHistory without action
   */
  export type SlideHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SlideHistory
     */
    select?: SlideHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SlideHistory
     */
    omit?: SlideHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SlideHistoryInclude<ExtArgs> | null
  }


  /**
   * Model DesignGuide
   */

  export type AggregateDesignGuide = {
    _count: DesignGuideCountAggregateOutputType | null
    _min: DesignGuideMinAggregateOutputType | null
    _max: DesignGuideMaxAggregateOutputType | null
  }

  export type DesignGuideMinAggregateOutputType = {
    id: string | null
    presentationId: string | null
    mcpSessionId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignGuideMaxAggregateOutputType = {
    id: string | null
    presentationId: string | null
    mcpSessionId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignGuideCountAggregateOutputType = {
    id: number
    presentationId: number
    guideContent: number
    mcpSessionId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DesignGuideMinAggregateInputType = {
    id?: true
    presentationId?: true
    mcpSessionId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignGuideMaxAggregateInputType = {
    id?: true
    presentationId?: true
    mcpSessionId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignGuideCountAggregateInputType = {
    id?: true
    presentationId?: true
    guideContent?: true
    mcpSessionId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DesignGuideAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignGuide to aggregate.
     */
    where?: DesignGuideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignGuides to fetch.
     */
    orderBy?: DesignGuideOrderByWithRelationInput | DesignGuideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DesignGuideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignGuides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignGuides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DesignGuides
    **/
    _count?: true | DesignGuideCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DesignGuideMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DesignGuideMaxAggregateInputType
  }

  export type GetDesignGuideAggregateType<T extends DesignGuideAggregateArgs> = {
        [P in keyof T & keyof AggregateDesignGuide]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDesignGuide[P]>
      : GetScalarType<T[P], AggregateDesignGuide[P]>
  }




  export type DesignGuideGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignGuideWhereInput
    orderBy?: DesignGuideOrderByWithAggregationInput | DesignGuideOrderByWithAggregationInput[]
    by: DesignGuideScalarFieldEnum[] | DesignGuideScalarFieldEnum
    having?: DesignGuideScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DesignGuideCountAggregateInputType | true
    _min?: DesignGuideMinAggregateInputType
    _max?: DesignGuideMaxAggregateInputType
  }

  export type DesignGuideGroupByOutputType = {
    id: string
    presentationId: string
    guideContent: JsonValue
    mcpSessionId: string | null
    createdAt: Date
    updatedAt: Date
    _count: DesignGuideCountAggregateOutputType | null
    _min: DesignGuideMinAggregateOutputType | null
    _max: DesignGuideMaxAggregateOutputType | null
  }

  type GetDesignGuideGroupByPayload<T extends DesignGuideGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DesignGuideGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DesignGuideGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DesignGuideGroupByOutputType[P]>
            : GetScalarType<T[P], DesignGuideGroupByOutputType[P]>
        }
      >
    >


  export type DesignGuideSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    guideContent?: boolean
    mcpSessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designGuide"]>

  export type DesignGuideSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    guideContent?: boolean
    mcpSessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designGuide"]>

  export type DesignGuideSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    presentationId?: boolean
    guideContent?: boolean
    mcpSessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designGuide"]>

  export type DesignGuideSelectScalar = {
    id?: boolean
    presentationId?: boolean
    guideContent?: boolean
    mcpSessionId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DesignGuideOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "presentationId" | "guideContent" | "mcpSessionId" | "createdAt" | "updatedAt", ExtArgs["result"]["designGuide"]>
  export type DesignGuideInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }
  export type DesignGuideIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }
  export type DesignGuideIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    presentation?: boolean | PresentationDefaultArgs<ExtArgs>
  }

  export type $DesignGuidePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DesignGuide"
    objects: {
      presentation: Prisma.$PresentationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      presentationId: string
      guideContent: Prisma.JsonValue
      mcpSessionId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["designGuide"]>
    composites: {}
  }

  type DesignGuideGetPayload<S extends boolean | null | undefined | DesignGuideDefaultArgs> = $Result.GetResult<Prisma.$DesignGuidePayload, S>

  type DesignGuideCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DesignGuideFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DesignGuideCountAggregateInputType | true
    }

  export interface DesignGuideDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DesignGuide'], meta: { name: 'DesignGuide' } }
    /**
     * Find zero or one DesignGuide that matches the filter.
     * @param {DesignGuideFindUniqueArgs} args - Arguments to find a DesignGuide
     * @example
     * // Get one DesignGuide
     * const designGuide = await prisma.designGuide.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DesignGuideFindUniqueArgs>(args: SelectSubset<T, DesignGuideFindUniqueArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DesignGuide that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DesignGuideFindUniqueOrThrowArgs} args - Arguments to find a DesignGuide
     * @example
     * // Get one DesignGuide
     * const designGuide = await prisma.designGuide.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DesignGuideFindUniqueOrThrowArgs>(args: SelectSubset<T, DesignGuideFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignGuide that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideFindFirstArgs} args - Arguments to find a DesignGuide
     * @example
     * // Get one DesignGuide
     * const designGuide = await prisma.designGuide.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DesignGuideFindFirstArgs>(args?: SelectSubset<T, DesignGuideFindFirstArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignGuide that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideFindFirstOrThrowArgs} args - Arguments to find a DesignGuide
     * @example
     * // Get one DesignGuide
     * const designGuide = await prisma.designGuide.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DesignGuideFindFirstOrThrowArgs>(args?: SelectSubset<T, DesignGuideFindFirstOrThrowArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DesignGuides that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DesignGuides
     * const designGuides = await prisma.designGuide.findMany()
     * 
     * // Get first 10 DesignGuides
     * const designGuides = await prisma.designGuide.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const designGuideWithIdOnly = await prisma.designGuide.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DesignGuideFindManyArgs>(args?: SelectSubset<T, DesignGuideFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DesignGuide.
     * @param {DesignGuideCreateArgs} args - Arguments to create a DesignGuide.
     * @example
     * // Create one DesignGuide
     * const DesignGuide = await prisma.designGuide.create({
     *   data: {
     *     // ... data to create a DesignGuide
     *   }
     * })
     * 
     */
    create<T extends DesignGuideCreateArgs>(args: SelectSubset<T, DesignGuideCreateArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DesignGuides.
     * @param {DesignGuideCreateManyArgs} args - Arguments to create many DesignGuides.
     * @example
     * // Create many DesignGuides
     * const designGuide = await prisma.designGuide.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DesignGuideCreateManyArgs>(args?: SelectSubset<T, DesignGuideCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DesignGuides and returns the data saved in the database.
     * @param {DesignGuideCreateManyAndReturnArgs} args - Arguments to create many DesignGuides.
     * @example
     * // Create many DesignGuides
     * const designGuide = await prisma.designGuide.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DesignGuides and only return the `id`
     * const designGuideWithIdOnly = await prisma.designGuide.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DesignGuideCreateManyAndReturnArgs>(args?: SelectSubset<T, DesignGuideCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DesignGuide.
     * @param {DesignGuideDeleteArgs} args - Arguments to delete one DesignGuide.
     * @example
     * // Delete one DesignGuide
     * const DesignGuide = await prisma.designGuide.delete({
     *   where: {
     *     // ... filter to delete one DesignGuide
     *   }
     * })
     * 
     */
    delete<T extends DesignGuideDeleteArgs>(args: SelectSubset<T, DesignGuideDeleteArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DesignGuide.
     * @param {DesignGuideUpdateArgs} args - Arguments to update one DesignGuide.
     * @example
     * // Update one DesignGuide
     * const designGuide = await prisma.designGuide.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DesignGuideUpdateArgs>(args: SelectSubset<T, DesignGuideUpdateArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DesignGuides.
     * @param {DesignGuideDeleteManyArgs} args - Arguments to filter DesignGuides to delete.
     * @example
     * // Delete a few DesignGuides
     * const { count } = await prisma.designGuide.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DesignGuideDeleteManyArgs>(args?: SelectSubset<T, DesignGuideDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignGuides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DesignGuides
     * const designGuide = await prisma.designGuide.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DesignGuideUpdateManyArgs>(args: SelectSubset<T, DesignGuideUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignGuides and returns the data updated in the database.
     * @param {DesignGuideUpdateManyAndReturnArgs} args - Arguments to update many DesignGuides.
     * @example
     * // Update many DesignGuides
     * const designGuide = await prisma.designGuide.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DesignGuides and only return the `id`
     * const designGuideWithIdOnly = await prisma.designGuide.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DesignGuideUpdateManyAndReturnArgs>(args: SelectSubset<T, DesignGuideUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DesignGuide.
     * @param {DesignGuideUpsertArgs} args - Arguments to update or create a DesignGuide.
     * @example
     * // Update or create a DesignGuide
     * const designGuide = await prisma.designGuide.upsert({
     *   create: {
     *     // ... data to create a DesignGuide
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DesignGuide we want to update
     *   }
     * })
     */
    upsert<T extends DesignGuideUpsertArgs>(args: SelectSubset<T, DesignGuideUpsertArgs<ExtArgs>>): Prisma__DesignGuideClient<$Result.GetResult<Prisma.$DesignGuidePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DesignGuides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideCountArgs} args - Arguments to filter DesignGuides to count.
     * @example
     * // Count the number of DesignGuides
     * const count = await prisma.designGuide.count({
     *   where: {
     *     // ... the filter for the DesignGuides we want to count
     *   }
     * })
    **/
    count<T extends DesignGuideCountArgs>(
      args?: Subset<T, DesignGuideCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DesignGuideCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DesignGuide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DesignGuideAggregateArgs>(args: Subset<T, DesignGuideAggregateArgs>): Prisma.PrismaPromise<GetDesignGuideAggregateType<T>>

    /**
     * Group by DesignGuide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGuideGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DesignGuideGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DesignGuideGroupByArgs['orderBy'] }
        : { orderBy?: DesignGuideGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DesignGuideGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDesignGuideGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DesignGuide model
   */
  readonly fields: DesignGuideFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DesignGuide.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DesignGuideClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    presentation<T extends PresentationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PresentationDefaultArgs<ExtArgs>>): Prisma__PresentationClient<$Result.GetResult<Prisma.$PresentationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DesignGuide model
   */
  interface DesignGuideFieldRefs {
    readonly id: FieldRef<"DesignGuide", 'String'>
    readonly presentationId: FieldRef<"DesignGuide", 'String'>
    readonly guideContent: FieldRef<"DesignGuide", 'Json'>
    readonly mcpSessionId: FieldRef<"DesignGuide", 'String'>
    readonly createdAt: FieldRef<"DesignGuide", 'DateTime'>
    readonly updatedAt: FieldRef<"DesignGuide", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DesignGuide findUnique
   */
  export type DesignGuideFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter, which DesignGuide to fetch.
     */
    where: DesignGuideWhereUniqueInput
  }

  /**
   * DesignGuide findUniqueOrThrow
   */
  export type DesignGuideFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter, which DesignGuide to fetch.
     */
    where: DesignGuideWhereUniqueInput
  }

  /**
   * DesignGuide findFirst
   */
  export type DesignGuideFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter, which DesignGuide to fetch.
     */
    where?: DesignGuideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignGuides to fetch.
     */
    orderBy?: DesignGuideOrderByWithRelationInput | DesignGuideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignGuides.
     */
    cursor?: DesignGuideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignGuides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignGuides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignGuides.
     */
    distinct?: DesignGuideScalarFieldEnum | DesignGuideScalarFieldEnum[]
  }

  /**
   * DesignGuide findFirstOrThrow
   */
  export type DesignGuideFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter, which DesignGuide to fetch.
     */
    where?: DesignGuideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignGuides to fetch.
     */
    orderBy?: DesignGuideOrderByWithRelationInput | DesignGuideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignGuides.
     */
    cursor?: DesignGuideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignGuides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignGuides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignGuides.
     */
    distinct?: DesignGuideScalarFieldEnum | DesignGuideScalarFieldEnum[]
  }

  /**
   * DesignGuide findMany
   */
  export type DesignGuideFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter, which DesignGuides to fetch.
     */
    where?: DesignGuideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignGuides to fetch.
     */
    orderBy?: DesignGuideOrderByWithRelationInput | DesignGuideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DesignGuides.
     */
    cursor?: DesignGuideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignGuides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignGuides.
     */
    skip?: number
    distinct?: DesignGuideScalarFieldEnum | DesignGuideScalarFieldEnum[]
  }

  /**
   * DesignGuide create
   */
  export type DesignGuideCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * The data needed to create a DesignGuide.
     */
    data: XOR<DesignGuideCreateInput, DesignGuideUncheckedCreateInput>
  }

  /**
   * DesignGuide createMany
   */
  export type DesignGuideCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DesignGuides.
     */
    data: DesignGuideCreateManyInput | DesignGuideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DesignGuide createManyAndReturn
   */
  export type DesignGuideCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * The data used to create many DesignGuides.
     */
    data: DesignGuideCreateManyInput | DesignGuideCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignGuide update
   */
  export type DesignGuideUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * The data needed to update a DesignGuide.
     */
    data: XOR<DesignGuideUpdateInput, DesignGuideUncheckedUpdateInput>
    /**
     * Choose, which DesignGuide to update.
     */
    where: DesignGuideWhereUniqueInput
  }

  /**
   * DesignGuide updateMany
   */
  export type DesignGuideUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DesignGuides.
     */
    data: XOR<DesignGuideUpdateManyMutationInput, DesignGuideUncheckedUpdateManyInput>
    /**
     * Filter which DesignGuides to update
     */
    where?: DesignGuideWhereInput
    /**
     * Limit how many DesignGuides to update.
     */
    limit?: number
  }

  /**
   * DesignGuide updateManyAndReturn
   */
  export type DesignGuideUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * The data used to update DesignGuides.
     */
    data: XOR<DesignGuideUpdateManyMutationInput, DesignGuideUncheckedUpdateManyInput>
    /**
     * Filter which DesignGuides to update
     */
    where?: DesignGuideWhereInput
    /**
     * Limit how many DesignGuides to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignGuide upsert
   */
  export type DesignGuideUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * The filter to search for the DesignGuide to update in case it exists.
     */
    where: DesignGuideWhereUniqueInput
    /**
     * In case the DesignGuide found by the `where` argument doesn't exist, create a new DesignGuide with this data.
     */
    create: XOR<DesignGuideCreateInput, DesignGuideUncheckedCreateInput>
    /**
     * In case the DesignGuide was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DesignGuideUpdateInput, DesignGuideUncheckedUpdateInput>
  }

  /**
   * DesignGuide delete
   */
  export type DesignGuideDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
    /**
     * Filter which DesignGuide to delete.
     */
    where: DesignGuideWhereUniqueInput
  }

  /**
   * DesignGuide deleteMany
   */
  export type DesignGuideDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignGuides to delete
     */
    where?: DesignGuideWhereInput
    /**
     * Limit how many DesignGuides to delete.
     */
    limit?: number
  }

  /**
   * DesignGuide without action
   */
  export type DesignGuideDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignGuide
     */
    select?: DesignGuideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignGuide
     */
    omit?: DesignGuideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignGuideInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PresentationScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    designGuide: 'designGuide',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    clientId: 'clientId',
    status: 'status',
    metadata: 'metadata'
  };

  export type PresentationScalarFieldEnum = (typeof PresentationScalarFieldEnum)[keyof typeof PresentationScalarFieldEnum]


  export const SlideScalarFieldEnum: {
    id: 'id',
    presentationId: 'presentationId',
    slideOrder: 'slideOrder',
    htmlContent: 'htmlContent',
    markdownSource: 'markdownSource',
    metadata: 'metadata',
    version: 'version',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SlideScalarFieldEnum = (typeof SlideScalarFieldEnum)[keyof typeof SlideScalarFieldEnum]


  export const SlideHistoryScalarFieldEnum: {
    id: 'id',
    slideId: 'slideId',
    htmlContent: 'htmlContent',
    markdownSource: 'markdownSource',
    metadata: 'metadata',
    version: 'version',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    changeSummary: 'changeSummary'
  };

  export type SlideHistoryScalarFieldEnum = (typeof SlideHistoryScalarFieldEnum)[keyof typeof SlideHistoryScalarFieldEnum]


  export const DesignGuideScalarFieldEnum: {
    id: 'id',
    presentationId: 'presentationId',
    guideContent: 'guideContent',
    mcpSessionId: 'mcpSessionId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DesignGuideScalarFieldEnum = (typeof DesignGuideScalarFieldEnum)[keyof typeof DesignGuideScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PresentationWhereInput = {
    AND?: PresentationWhereInput | PresentationWhereInput[]
    OR?: PresentationWhereInput[]
    NOT?: PresentationWhereInput | PresentationWhereInput[]
    id?: UuidFilter<"Presentation"> | string
    title?: StringFilter<"Presentation"> | string
    description?: StringNullableFilter<"Presentation"> | string | null
    designGuide?: StringNullableFilter<"Presentation"> | string | null
    createdAt?: DateTimeFilter<"Presentation"> | Date | string
    updatedAt?: DateTimeFilter<"Presentation"> | Date | string
    userId?: StringNullableFilter<"Presentation"> | string | null
    clientId?: StringNullableFilter<"Presentation"> | string | null
    status?: StringFilter<"Presentation"> | string
    metadata?: JsonFilter<"Presentation">
    slides?: SlideListRelationFilter
    designGuides?: DesignGuideListRelationFilter
  }

  export type PresentationOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    designGuide?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    clientId?: SortOrderInput | SortOrder
    status?: SortOrder
    metadata?: SortOrder
    slides?: SlideOrderByRelationAggregateInput
    designGuides?: DesignGuideOrderByRelationAggregateInput
  }

  export type PresentationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PresentationWhereInput | PresentationWhereInput[]
    OR?: PresentationWhereInput[]
    NOT?: PresentationWhereInput | PresentationWhereInput[]
    title?: StringFilter<"Presentation"> | string
    description?: StringNullableFilter<"Presentation"> | string | null
    designGuide?: StringNullableFilter<"Presentation"> | string | null
    createdAt?: DateTimeFilter<"Presentation"> | Date | string
    updatedAt?: DateTimeFilter<"Presentation"> | Date | string
    userId?: StringNullableFilter<"Presentation"> | string | null
    clientId?: StringNullableFilter<"Presentation"> | string | null
    status?: StringFilter<"Presentation"> | string
    metadata?: JsonFilter<"Presentation">
    slides?: SlideListRelationFilter
    designGuides?: DesignGuideListRelationFilter
  }, "id">

  export type PresentationOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    designGuide?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    clientId?: SortOrderInput | SortOrder
    status?: SortOrder
    metadata?: SortOrder
    _count?: PresentationCountOrderByAggregateInput
    _max?: PresentationMaxOrderByAggregateInput
    _min?: PresentationMinOrderByAggregateInput
  }

  export type PresentationScalarWhereWithAggregatesInput = {
    AND?: PresentationScalarWhereWithAggregatesInput | PresentationScalarWhereWithAggregatesInput[]
    OR?: PresentationScalarWhereWithAggregatesInput[]
    NOT?: PresentationScalarWhereWithAggregatesInput | PresentationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Presentation"> | string
    title?: StringWithAggregatesFilter<"Presentation"> | string
    description?: StringNullableWithAggregatesFilter<"Presentation"> | string | null
    designGuide?: StringNullableWithAggregatesFilter<"Presentation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Presentation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Presentation"> | Date | string
    userId?: StringNullableWithAggregatesFilter<"Presentation"> | string | null
    clientId?: StringNullableWithAggregatesFilter<"Presentation"> | string | null
    status?: StringWithAggregatesFilter<"Presentation"> | string
    metadata?: JsonWithAggregatesFilter<"Presentation">
  }

  export type SlideWhereInput = {
    AND?: SlideWhereInput | SlideWhereInput[]
    OR?: SlideWhereInput[]
    NOT?: SlideWhereInput | SlideWhereInput[]
    id?: UuidFilter<"Slide"> | string
    presentationId?: UuidFilter<"Slide"> | string
    slideOrder?: IntFilter<"Slide"> | number
    htmlContent?: StringFilter<"Slide"> | string
    markdownSource?: StringNullableFilter<"Slide"> | string | null
    metadata?: JsonFilter<"Slide">
    version?: IntFilter<"Slide"> | number
    createdAt?: DateTimeFilter<"Slide"> | Date | string
    updatedAt?: DateTimeFilter<"Slide"> | Date | string
    presentation?: XOR<PresentationScalarRelationFilter, PresentationWhereInput>
    history?: SlideHistoryListRelationFilter
  }

  export type SlideOrderByWithRelationInput = {
    id?: SortOrder
    presentationId?: SortOrder
    slideOrder?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrderInput | SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    presentation?: PresentationOrderByWithRelationInput
    history?: SlideHistoryOrderByRelationAggregateInput
  }

  export type SlideWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    presentationId_slideOrder?: SlidePresentationIdSlideOrderCompoundUniqueInput
    AND?: SlideWhereInput | SlideWhereInput[]
    OR?: SlideWhereInput[]
    NOT?: SlideWhereInput | SlideWhereInput[]
    presentationId?: UuidFilter<"Slide"> | string
    slideOrder?: IntFilter<"Slide"> | number
    htmlContent?: StringFilter<"Slide"> | string
    markdownSource?: StringNullableFilter<"Slide"> | string | null
    metadata?: JsonFilter<"Slide">
    version?: IntFilter<"Slide"> | number
    createdAt?: DateTimeFilter<"Slide"> | Date | string
    updatedAt?: DateTimeFilter<"Slide"> | Date | string
    presentation?: XOR<PresentationScalarRelationFilter, PresentationWhereInput>
    history?: SlideHistoryListRelationFilter
  }, "id" | "presentationId_slideOrder">

  export type SlideOrderByWithAggregationInput = {
    id?: SortOrder
    presentationId?: SortOrder
    slideOrder?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrderInput | SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SlideCountOrderByAggregateInput
    _avg?: SlideAvgOrderByAggregateInput
    _max?: SlideMaxOrderByAggregateInput
    _min?: SlideMinOrderByAggregateInput
    _sum?: SlideSumOrderByAggregateInput
  }

  export type SlideScalarWhereWithAggregatesInput = {
    AND?: SlideScalarWhereWithAggregatesInput | SlideScalarWhereWithAggregatesInput[]
    OR?: SlideScalarWhereWithAggregatesInput[]
    NOT?: SlideScalarWhereWithAggregatesInput | SlideScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Slide"> | string
    presentationId?: UuidWithAggregatesFilter<"Slide"> | string
    slideOrder?: IntWithAggregatesFilter<"Slide"> | number
    htmlContent?: StringWithAggregatesFilter<"Slide"> | string
    markdownSource?: StringNullableWithAggregatesFilter<"Slide"> | string | null
    metadata?: JsonWithAggregatesFilter<"Slide">
    version?: IntWithAggregatesFilter<"Slide"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Slide"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Slide"> | Date | string
  }

  export type SlideHistoryWhereInput = {
    AND?: SlideHistoryWhereInput | SlideHistoryWhereInput[]
    OR?: SlideHistoryWhereInput[]
    NOT?: SlideHistoryWhereInput | SlideHistoryWhereInput[]
    id?: UuidFilter<"SlideHistory"> | string
    slideId?: UuidFilter<"SlideHistory"> | string
    htmlContent?: StringFilter<"SlideHistory"> | string
    markdownSource?: StringNullableFilter<"SlideHistory"> | string | null
    metadata?: JsonFilter<"SlideHistory">
    version?: IntFilter<"SlideHistory"> | number
    createdAt?: DateTimeFilter<"SlideHistory"> | Date | string
    createdBy?: StringNullableFilter<"SlideHistory"> | string | null
    changeSummary?: StringNullableFilter<"SlideHistory"> | string | null
    slide?: XOR<SlideScalarRelationFilter, SlideWhereInput>
  }

  export type SlideHistoryOrderByWithRelationInput = {
    id?: SortOrder
    slideId?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrderInput | SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    changeSummary?: SortOrderInput | SortOrder
    slide?: SlideOrderByWithRelationInput
  }

  export type SlideHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SlideHistoryWhereInput | SlideHistoryWhereInput[]
    OR?: SlideHistoryWhereInput[]
    NOT?: SlideHistoryWhereInput | SlideHistoryWhereInput[]
    slideId?: UuidFilter<"SlideHistory"> | string
    htmlContent?: StringFilter<"SlideHistory"> | string
    markdownSource?: StringNullableFilter<"SlideHistory"> | string | null
    metadata?: JsonFilter<"SlideHistory">
    version?: IntFilter<"SlideHistory"> | number
    createdAt?: DateTimeFilter<"SlideHistory"> | Date | string
    createdBy?: StringNullableFilter<"SlideHistory"> | string | null
    changeSummary?: StringNullableFilter<"SlideHistory"> | string | null
    slide?: XOR<SlideScalarRelationFilter, SlideWhereInput>
  }, "id">

  export type SlideHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    slideId?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrderInput | SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    changeSummary?: SortOrderInput | SortOrder
    _count?: SlideHistoryCountOrderByAggregateInput
    _avg?: SlideHistoryAvgOrderByAggregateInput
    _max?: SlideHistoryMaxOrderByAggregateInput
    _min?: SlideHistoryMinOrderByAggregateInput
    _sum?: SlideHistorySumOrderByAggregateInput
  }

  export type SlideHistoryScalarWhereWithAggregatesInput = {
    AND?: SlideHistoryScalarWhereWithAggregatesInput | SlideHistoryScalarWhereWithAggregatesInput[]
    OR?: SlideHistoryScalarWhereWithAggregatesInput[]
    NOT?: SlideHistoryScalarWhereWithAggregatesInput | SlideHistoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SlideHistory"> | string
    slideId?: UuidWithAggregatesFilter<"SlideHistory"> | string
    htmlContent?: StringWithAggregatesFilter<"SlideHistory"> | string
    markdownSource?: StringNullableWithAggregatesFilter<"SlideHistory"> | string | null
    metadata?: JsonWithAggregatesFilter<"SlideHistory">
    version?: IntWithAggregatesFilter<"SlideHistory"> | number
    createdAt?: DateTimeWithAggregatesFilter<"SlideHistory"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"SlideHistory"> | string | null
    changeSummary?: StringNullableWithAggregatesFilter<"SlideHistory"> | string | null
  }

  export type DesignGuideWhereInput = {
    AND?: DesignGuideWhereInput | DesignGuideWhereInput[]
    OR?: DesignGuideWhereInput[]
    NOT?: DesignGuideWhereInput | DesignGuideWhereInput[]
    id?: UuidFilter<"DesignGuide"> | string
    presentationId?: UuidFilter<"DesignGuide"> | string
    guideContent?: JsonFilter<"DesignGuide">
    mcpSessionId?: StringNullableFilter<"DesignGuide"> | string | null
    createdAt?: DateTimeFilter<"DesignGuide"> | Date | string
    updatedAt?: DateTimeFilter<"DesignGuide"> | Date | string
    presentation?: XOR<PresentationScalarRelationFilter, PresentationWhereInput>
  }

  export type DesignGuideOrderByWithRelationInput = {
    id?: SortOrder
    presentationId?: SortOrder
    guideContent?: SortOrder
    mcpSessionId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    presentation?: PresentationOrderByWithRelationInput
  }

  export type DesignGuideWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DesignGuideWhereInput | DesignGuideWhereInput[]
    OR?: DesignGuideWhereInput[]
    NOT?: DesignGuideWhereInput | DesignGuideWhereInput[]
    presentationId?: UuidFilter<"DesignGuide"> | string
    guideContent?: JsonFilter<"DesignGuide">
    mcpSessionId?: StringNullableFilter<"DesignGuide"> | string | null
    createdAt?: DateTimeFilter<"DesignGuide"> | Date | string
    updatedAt?: DateTimeFilter<"DesignGuide"> | Date | string
    presentation?: XOR<PresentationScalarRelationFilter, PresentationWhereInput>
  }, "id">

  export type DesignGuideOrderByWithAggregationInput = {
    id?: SortOrder
    presentationId?: SortOrder
    guideContent?: SortOrder
    mcpSessionId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DesignGuideCountOrderByAggregateInput
    _max?: DesignGuideMaxOrderByAggregateInput
    _min?: DesignGuideMinOrderByAggregateInput
  }

  export type DesignGuideScalarWhereWithAggregatesInput = {
    AND?: DesignGuideScalarWhereWithAggregatesInput | DesignGuideScalarWhereWithAggregatesInput[]
    OR?: DesignGuideScalarWhereWithAggregatesInput[]
    NOT?: DesignGuideScalarWhereWithAggregatesInput | DesignGuideScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"DesignGuide"> | string
    presentationId?: UuidWithAggregatesFilter<"DesignGuide"> | string
    guideContent?: JsonWithAggregatesFilter<"DesignGuide">
    mcpSessionId?: StringNullableWithAggregatesFilter<"DesignGuide"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DesignGuide"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DesignGuide"> | Date | string
  }

  export type PresentationCreateInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideCreateNestedManyWithoutPresentationInput
    designGuides?: DesignGuideCreateNestedManyWithoutPresentationInput
  }

  export type PresentationUncheckedCreateInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUncheckedCreateNestedManyWithoutPresentationInput
    designGuides?: DesignGuideUncheckedCreateNestedManyWithoutPresentationInput
  }

  export type PresentationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUpdateManyWithoutPresentationNestedInput
    designGuides?: DesignGuideUpdateManyWithoutPresentationNestedInput
  }

  export type PresentationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUncheckedUpdateManyWithoutPresentationNestedInput
    designGuides?: DesignGuideUncheckedUpdateManyWithoutPresentationNestedInput
  }

  export type PresentationCreateManyInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type PresentationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type PresentationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
  }

  export type SlideCreateInput = {
    id?: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    presentation: PresentationCreateNestedOneWithoutSlidesInput
    history?: SlideHistoryCreateNestedManyWithoutSlideInput
  }

  export type SlideUncheckedCreateInput = {
    id?: string
    presentationId: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    history?: SlideHistoryUncheckedCreateNestedManyWithoutSlideInput
  }

  export type SlideUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    presentation?: PresentationUpdateOneRequiredWithoutSlidesNestedInput
    history?: SlideHistoryUpdateManyWithoutSlideNestedInput
  }

  export type SlideUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    presentationId?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    history?: SlideHistoryUncheckedUpdateManyWithoutSlideNestedInput
  }

  export type SlideCreateManyInput = {
    id?: string
    presentationId: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SlideUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SlideUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    presentationId?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SlideHistoryCreateInput = {
    id?: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
    slide: SlideCreateNestedOneWithoutHistoryInput
  }

  export type SlideHistoryUncheckedCreateInput = {
    id?: string
    slideId: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
  }

  export type SlideHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
    slide?: SlideUpdateOneRequiredWithoutHistoryNestedInput
  }

  export type SlideHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideId?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SlideHistoryCreateManyInput = {
    id?: string
    slideId: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
  }

  export type SlideHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SlideHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideId?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DesignGuideCreateInput = {
    id?: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    presentation: PresentationCreateNestedOneWithoutDesignGuidesInput
  }

  export type DesignGuideUncheckedCreateInput = {
    id?: string
    presentationId: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignGuideUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    presentation?: PresentationUpdateOneRequiredWithoutDesignGuidesNestedInput
  }

  export type DesignGuideUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    presentationId?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignGuideCreateManyInput = {
    id?: string
    presentationId: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignGuideUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignGuideUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    presentationId?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type SlideListRelationFilter = {
    every?: SlideWhereInput
    some?: SlideWhereInput
    none?: SlideWhereInput
  }

  export type DesignGuideListRelationFilter = {
    every?: DesignGuideWhereInput
    some?: DesignGuideWhereInput
    none?: DesignGuideWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SlideOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DesignGuideOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PresentationCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    designGuide?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    clientId?: SortOrder
    status?: SortOrder
    metadata?: SortOrder
  }

  export type PresentationMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    designGuide?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    clientId?: SortOrder
    status?: SortOrder
  }

  export type PresentationMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    designGuide?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    clientId?: SortOrder
    status?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type PresentationScalarRelationFilter = {
    is?: PresentationWhereInput
    isNot?: PresentationWhereInput
  }

  export type SlideHistoryListRelationFilter = {
    every?: SlideHistoryWhereInput
    some?: SlideHistoryWhereInput
    none?: SlideHistoryWhereInput
  }

  export type SlideHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SlidePresentationIdSlideOrderCompoundUniqueInput = {
    presentationId: string
    slideOrder: number
  }

  export type SlideCountOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    slideOrder?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SlideAvgOrderByAggregateInput = {
    slideOrder?: SortOrder
    version?: SortOrder
  }

  export type SlideMaxOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    slideOrder?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SlideMinOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    slideOrder?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SlideSumOrderByAggregateInput = {
    slideOrder?: SortOrder
    version?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type SlideScalarRelationFilter = {
    is?: SlideWhereInput
    isNot?: SlideWhereInput
  }

  export type SlideHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    slideId?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    metadata?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    changeSummary?: SortOrder
  }

  export type SlideHistoryAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type SlideHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    slideId?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    changeSummary?: SortOrder
  }

  export type SlideHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    slideId?: SortOrder
    htmlContent?: SortOrder
    markdownSource?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    changeSummary?: SortOrder
  }

  export type SlideHistorySumOrderByAggregateInput = {
    version?: SortOrder
  }

  export type DesignGuideCountOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    guideContent?: SortOrder
    mcpSessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignGuideMaxOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    mcpSessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignGuideMinOrderByAggregateInput = {
    id?: SortOrder
    presentationId?: SortOrder
    mcpSessionId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SlideCreateNestedManyWithoutPresentationInput = {
    create?: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput> | SlideCreateWithoutPresentationInput[] | SlideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: SlideCreateOrConnectWithoutPresentationInput | SlideCreateOrConnectWithoutPresentationInput[]
    createMany?: SlideCreateManyPresentationInputEnvelope
    connect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
  }

  export type DesignGuideCreateNestedManyWithoutPresentationInput = {
    create?: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput> | DesignGuideCreateWithoutPresentationInput[] | DesignGuideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: DesignGuideCreateOrConnectWithoutPresentationInput | DesignGuideCreateOrConnectWithoutPresentationInput[]
    createMany?: DesignGuideCreateManyPresentationInputEnvelope
    connect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
  }

  export type SlideUncheckedCreateNestedManyWithoutPresentationInput = {
    create?: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput> | SlideCreateWithoutPresentationInput[] | SlideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: SlideCreateOrConnectWithoutPresentationInput | SlideCreateOrConnectWithoutPresentationInput[]
    createMany?: SlideCreateManyPresentationInputEnvelope
    connect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
  }

  export type DesignGuideUncheckedCreateNestedManyWithoutPresentationInput = {
    create?: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput> | DesignGuideCreateWithoutPresentationInput[] | DesignGuideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: DesignGuideCreateOrConnectWithoutPresentationInput | DesignGuideCreateOrConnectWithoutPresentationInput[]
    createMany?: DesignGuideCreateManyPresentationInputEnvelope
    connect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SlideUpdateManyWithoutPresentationNestedInput = {
    create?: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput> | SlideCreateWithoutPresentationInput[] | SlideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: SlideCreateOrConnectWithoutPresentationInput | SlideCreateOrConnectWithoutPresentationInput[]
    upsert?: SlideUpsertWithWhereUniqueWithoutPresentationInput | SlideUpsertWithWhereUniqueWithoutPresentationInput[]
    createMany?: SlideCreateManyPresentationInputEnvelope
    set?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    disconnect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    delete?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    connect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    update?: SlideUpdateWithWhereUniqueWithoutPresentationInput | SlideUpdateWithWhereUniqueWithoutPresentationInput[]
    updateMany?: SlideUpdateManyWithWhereWithoutPresentationInput | SlideUpdateManyWithWhereWithoutPresentationInput[]
    deleteMany?: SlideScalarWhereInput | SlideScalarWhereInput[]
  }

  export type DesignGuideUpdateManyWithoutPresentationNestedInput = {
    create?: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput> | DesignGuideCreateWithoutPresentationInput[] | DesignGuideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: DesignGuideCreateOrConnectWithoutPresentationInput | DesignGuideCreateOrConnectWithoutPresentationInput[]
    upsert?: DesignGuideUpsertWithWhereUniqueWithoutPresentationInput | DesignGuideUpsertWithWhereUniqueWithoutPresentationInput[]
    createMany?: DesignGuideCreateManyPresentationInputEnvelope
    set?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    disconnect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    delete?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    connect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    update?: DesignGuideUpdateWithWhereUniqueWithoutPresentationInput | DesignGuideUpdateWithWhereUniqueWithoutPresentationInput[]
    updateMany?: DesignGuideUpdateManyWithWhereWithoutPresentationInput | DesignGuideUpdateManyWithWhereWithoutPresentationInput[]
    deleteMany?: DesignGuideScalarWhereInput | DesignGuideScalarWhereInput[]
  }

  export type SlideUncheckedUpdateManyWithoutPresentationNestedInput = {
    create?: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput> | SlideCreateWithoutPresentationInput[] | SlideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: SlideCreateOrConnectWithoutPresentationInput | SlideCreateOrConnectWithoutPresentationInput[]
    upsert?: SlideUpsertWithWhereUniqueWithoutPresentationInput | SlideUpsertWithWhereUniqueWithoutPresentationInput[]
    createMany?: SlideCreateManyPresentationInputEnvelope
    set?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    disconnect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    delete?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    connect?: SlideWhereUniqueInput | SlideWhereUniqueInput[]
    update?: SlideUpdateWithWhereUniqueWithoutPresentationInput | SlideUpdateWithWhereUniqueWithoutPresentationInput[]
    updateMany?: SlideUpdateManyWithWhereWithoutPresentationInput | SlideUpdateManyWithWhereWithoutPresentationInput[]
    deleteMany?: SlideScalarWhereInput | SlideScalarWhereInput[]
  }

  export type DesignGuideUncheckedUpdateManyWithoutPresentationNestedInput = {
    create?: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput> | DesignGuideCreateWithoutPresentationInput[] | DesignGuideUncheckedCreateWithoutPresentationInput[]
    connectOrCreate?: DesignGuideCreateOrConnectWithoutPresentationInput | DesignGuideCreateOrConnectWithoutPresentationInput[]
    upsert?: DesignGuideUpsertWithWhereUniqueWithoutPresentationInput | DesignGuideUpsertWithWhereUniqueWithoutPresentationInput[]
    createMany?: DesignGuideCreateManyPresentationInputEnvelope
    set?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    disconnect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    delete?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    connect?: DesignGuideWhereUniqueInput | DesignGuideWhereUniqueInput[]
    update?: DesignGuideUpdateWithWhereUniqueWithoutPresentationInput | DesignGuideUpdateWithWhereUniqueWithoutPresentationInput[]
    updateMany?: DesignGuideUpdateManyWithWhereWithoutPresentationInput | DesignGuideUpdateManyWithWhereWithoutPresentationInput[]
    deleteMany?: DesignGuideScalarWhereInput | DesignGuideScalarWhereInput[]
  }

  export type PresentationCreateNestedOneWithoutSlidesInput = {
    create?: XOR<PresentationCreateWithoutSlidesInput, PresentationUncheckedCreateWithoutSlidesInput>
    connectOrCreate?: PresentationCreateOrConnectWithoutSlidesInput
    connect?: PresentationWhereUniqueInput
  }

  export type SlideHistoryCreateNestedManyWithoutSlideInput = {
    create?: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput> | SlideHistoryCreateWithoutSlideInput[] | SlideHistoryUncheckedCreateWithoutSlideInput[]
    connectOrCreate?: SlideHistoryCreateOrConnectWithoutSlideInput | SlideHistoryCreateOrConnectWithoutSlideInput[]
    createMany?: SlideHistoryCreateManySlideInputEnvelope
    connect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
  }

  export type SlideHistoryUncheckedCreateNestedManyWithoutSlideInput = {
    create?: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput> | SlideHistoryCreateWithoutSlideInput[] | SlideHistoryUncheckedCreateWithoutSlideInput[]
    connectOrCreate?: SlideHistoryCreateOrConnectWithoutSlideInput | SlideHistoryCreateOrConnectWithoutSlideInput[]
    createMany?: SlideHistoryCreateManySlideInputEnvelope
    connect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PresentationUpdateOneRequiredWithoutSlidesNestedInput = {
    create?: XOR<PresentationCreateWithoutSlidesInput, PresentationUncheckedCreateWithoutSlidesInput>
    connectOrCreate?: PresentationCreateOrConnectWithoutSlidesInput
    upsert?: PresentationUpsertWithoutSlidesInput
    connect?: PresentationWhereUniqueInput
    update?: XOR<XOR<PresentationUpdateToOneWithWhereWithoutSlidesInput, PresentationUpdateWithoutSlidesInput>, PresentationUncheckedUpdateWithoutSlidesInput>
  }

  export type SlideHistoryUpdateManyWithoutSlideNestedInput = {
    create?: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput> | SlideHistoryCreateWithoutSlideInput[] | SlideHistoryUncheckedCreateWithoutSlideInput[]
    connectOrCreate?: SlideHistoryCreateOrConnectWithoutSlideInput | SlideHistoryCreateOrConnectWithoutSlideInput[]
    upsert?: SlideHistoryUpsertWithWhereUniqueWithoutSlideInput | SlideHistoryUpsertWithWhereUniqueWithoutSlideInput[]
    createMany?: SlideHistoryCreateManySlideInputEnvelope
    set?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    disconnect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    delete?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    connect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    update?: SlideHistoryUpdateWithWhereUniqueWithoutSlideInput | SlideHistoryUpdateWithWhereUniqueWithoutSlideInput[]
    updateMany?: SlideHistoryUpdateManyWithWhereWithoutSlideInput | SlideHistoryUpdateManyWithWhereWithoutSlideInput[]
    deleteMany?: SlideHistoryScalarWhereInput | SlideHistoryScalarWhereInput[]
  }

  export type SlideHistoryUncheckedUpdateManyWithoutSlideNestedInput = {
    create?: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput> | SlideHistoryCreateWithoutSlideInput[] | SlideHistoryUncheckedCreateWithoutSlideInput[]
    connectOrCreate?: SlideHistoryCreateOrConnectWithoutSlideInput | SlideHistoryCreateOrConnectWithoutSlideInput[]
    upsert?: SlideHistoryUpsertWithWhereUniqueWithoutSlideInput | SlideHistoryUpsertWithWhereUniqueWithoutSlideInput[]
    createMany?: SlideHistoryCreateManySlideInputEnvelope
    set?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    disconnect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    delete?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    connect?: SlideHistoryWhereUniqueInput | SlideHistoryWhereUniqueInput[]
    update?: SlideHistoryUpdateWithWhereUniqueWithoutSlideInput | SlideHistoryUpdateWithWhereUniqueWithoutSlideInput[]
    updateMany?: SlideHistoryUpdateManyWithWhereWithoutSlideInput | SlideHistoryUpdateManyWithWhereWithoutSlideInput[]
    deleteMany?: SlideHistoryScalarWhereInput | SlideHistoryScalarWhereInput[]
  }

  export type SlideCreateNestedOneWithoutHistoryInput = {
    create?: XOR<SlideCreateWithoutHistoryInput, SlideUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: SlideCreateOrConnectWithoutHistoryInput
    connect?: SlideWhereUniqueInput
  }

  export type SlideUpdateOneRequiredWithoutHistoryNestedInput = {
    create?: XOR<SlideCreateWithoutHistoryInput, SlideUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: SlideCreateOrConnectWithoutHistoryInput
    upsert?: SlideUpsertWithoutHistoryInput
    connect?: SlideWhereUniqueInput
    update?: XOR<XOR<SlideUpdateToOneWithWhereWithoutHistoryInput, SlideUpdateWithoutHistoryInput>, SlideUncheckedUpdateWithoutHistoryInput>
  }

  export type PresentationCreateNestedOneWithoutDesignGuidesInput = {
    create?: XOR<PresentationCreateWithoutDesignGuidesInput, PresentationUncheckedCreateWithoutDesignGuidesInput>
    connectOrCreate?: PresentationCreateOrConnectWithoutDesignGuidesInput
    connect?: PresentationWhereUniqueInput
  }

  export type PresentationUpdateOneRequiredWithoutDesignGuidesNestedInput = {
    create?: XOR<PresentationCreateWithoutDesignGuidesInput, PresentationUncheckedCreateWithoutDesignGuidesInput>
    connectOrCreate?: PresentationCreateOrConnectWithoutDesignGuidesInput
    upsert?: PresentationUpsertWithoutDesignGuidesInput
    connect?: PresentationWhereUniqueInput
    update?: XOR<XOR<PresentationUpdateToOneWithWhereWithoutDesignGuidesInput, PresentationUpdateWithoutDesignGuidesInput>, PresentationUncheckedUpdateWithoutDesignGuidesInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type SlideCreateWithoutPresentationInput = {
    id?: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    history?: SlideHistoryCreateNestedManyWithoutSlideInput
  }

  export type SlideUncheckedCreateWithoutPresentationInput = {
    id?: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    history?: SlideHistoryUncheckedCreateNestedManyWithoutSlideInput
  }

  export type SlideCreateOrConnectWithoutPresentationInput = {
    where: SlideWhereUniqueInput
    create: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput>
  }

  export type SlideCreateManyPresentationInputEnvelope = {
    data: SlideCreateManyPresentationInput | SlideCreateManyPresentationInput[]
    skipDuplicates?: boolean
  }

  export type DesignGuideCreateWithoutPresentationInput = {
    id?: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignGuideUncheckedCreateWithoutPresentationInput = {
    id?: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignGuideCreateOrConnectWithoutPresentationInput = {
    where: DesignGuideWhereUniqueInput
    create: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput>
  }

  export type DesignGuideCreateManyPresentationInputEnvelope = {
    data: DesignGuideCreateManyPresentationInput | DesignGuideCreateManyPresentationInput[]
    skipDuplicates?: boolean
  }

  export type SlideUpsertWithWhereUniqueWithoutPresentationInput = {
    where: SlideWhereUniqueInput
    update: XOR<SlideUpdateWithoutPresentationInput, SlideUncheckedUpdateWithoutPresentationInput>
    create: XOR<SlideCreateWithoutPresentationInput, SlideUncheckedCreateWithoutPresentationInput>
  }

  export type SlideUpdateWithWhereUniqueWithoutPresentationInput = {
    where: SlideWhereUniqueInput
    data: XOR<SlideUpdateWithoutPresentationInput, SlideUncheckedUpdateWithoutPresentationInput>
  }

  export type SlideUpdateManyWithWhereWithoutPresentationInput = {
    where: SlideScalarWhereInput
    data: XOR<SlideUpdateManyMutationInput, SlideUncheckedUpdateManyWithoutPresentationInput>
  }

  export type SlideScalarWhereInput = {
    AND?: SlideScalarWhereInput | SlideScalarWhereInput[]
    OR?: SlideScalarWhereInput[]
    NOT?: SlideScalarWhereInput | SlideScalarWhereInput[]
    id?: UuidFilter<"Slide"> | string
    presentationId?: UuidFilter<"Slide"> | string
    slideOrder?: IntFilter<"Slide"> | number
    htmlContent?: StringFilter<"Slide"> | string
    markdownSource?: StringNullableFilter<"Slide"> | string | null
    metadata?: JsonFilter<"Slide">
    version?: IntFilter<"Slide"> | number
    createdAt?: DateTimeFilter<"Slide"> | Date | string
    updatedAt?: DateTimeFilter<"Slide"> | Date | string
  }

  export type DesignGuideUpsertWithWhereUniqueWithoutPresentationInput = {
    where: DesignGuideWhereUniqueInput
    update: XOR<DesignGuideUpdateWithoutPresentationInput, DesignGuideUncheckedUpdateWithoutPresentationInput>
    create: XOR<DesignGuideCreateWithoutPresentationInput, DesignGuideUncheckedCreateWithoutPresentationInput>
  }

  export type DesignGuideUpdateWithWhereUniqueWithoutPresentationInput = {
    where: DesignGuideWhereUniqueInput
    data: XOR<DesignGuideUpdateWithoutPresentationInput, DesignGuideUncheckedUpdateWithoutPresentationInput>
  }

  export type DesignGuideUpdateManyWithWhereWithoutPresentationInput = {
    where: DesignGuideScalarWhereInput
    data: XOR<DesignGuideUpdateManyMutationInput, DesignGuideUncheckedUpdateManyWithoutPresentationInput>
  }

  export type DesignGuideScalarWhereInput = {
    AND?: DesignGuideScalarWhereInput | DesignGuideScalarWhereInput[]
    OR?: DesignGuideScalarWhereInput[]
    NOT?: DesignGuideScalarWhereInput | DesignGuideScalarWhereInput[]
    id?: UuidFilter<"DesignGuide"> | string
    presentationId?: UuidFilter<"DesignGuide"> | string
    guideContent?: JsonFilter<"DesignGuide">
    mcpSessionId?: StringNullableFilter<"DesignGuide"> | string | null
    createdAt?: DateTimeFilter<"DesignGuide"> | Date | string
    updatedAt?: DateTimeFilter<"DesignGuide"> | Date | string
  }

  export type PresentationCreateWithoutSlidesInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    designGuides?: DesignGuideCreateNestedManyWithoutPresentationInput
  }

  export type PresentationUncheckedCreateWithoutSlidesInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    designGuides?: DesignGuideUncheckedCreateNestedManyWithoutPresentationInput
  }

  export type PresentationCreateOrConnectWithoutSlidesInput = {
    where: PresentationWhereUniqueInput
    create: XOR<PresentationCreateWithoutSlidesInput, PresentationUncheckedCreateWithoutSlidesInput>
  }

  export type SlideHistoryCreateWithoutSlideInput = {
    id?: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
  }

  export type SlideHistoryUncheckedCreateWithoutSlideInput = {
    id?: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
  }

  export type SlideHistoryCreateOrConnectWithoutSlideInput = {
    where: SlideHistoryWhereUniqueInput
    create: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput>
  }

  export type SlideHistoryCreateManySlideInputEnvelope = {
    data: SlideHistoryCreateManySlideInput | SlideHistoryCreateManySlideInput[]
    skipDuplicates?: boolean
  }

  export type PresentationUpsertWithoutSlidesInput = {
    update: XOR<PresentationUpdateWithoutSlidesInput, PresentationUncheckedUpdateWithoutSlidesInput>
    create: XOR<PresentationCreateWithoutSlidesInput, PresentationUncheckedCreateWithoutSlidesInput>
    where?: PresentationWhereInput
  }

  export type PresentationUpdateToOneWithWhereWithoutSlidesInput = {
    where?: PresentationWhereInput
    data: XOR<PresentationUpdateWithoutSlidesInput, PresentationUncheckedUpdateWithoutSlidesInput>
  }

  export type PresentationUpdateWithoutSlidesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    designGuides?: DesignGuideUpdateManyWithoutPresentationNestedInput
  }

  export type PresentationUncheckedUpdateWithoutSlidesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    designGuides?: DesignGuideUncheckedUpdateManyWithoutPresentationNestedInput
  }

  export type SlideHistoryUpsertWithWhereUniqueWithoutSlideInput = {
    where: SlideHistoryWhereUniqueInput
    update: XOR<SlideHistoryUpdateWithoutSlideInput, SlideHistoryUncheckedUpdateWithoutSlideInput>
    create: XOR<SlideHistoryCreateWithoutSlideInput, SlideHistoryUncheckedCreateWithoutSlideInput>
  }

  export type SlideHistoryUpdateWithWhereUniqueWithoutSlideInput = {
    where: SlideHistoryWhereUniqueInput
    data: XOR<SlideHistoryUpdateWithoutSlideInput, SlideHistoryUncheckedUpdateWithoutSlideInput>
  }

  export type SlideHistoryUpdateManyWithWhereWithoutSlideInput = {
    where: SlideHistoryScalarWhereInput
    data: XOR<SlideHistoryUpdateManyMutationInput, SlideHistoryUncheckedUpdateManyWithoutSlideInput>
  }

  export type SlideHistoryScalarWhereInput = {
    AND?: SlideHistoryScalarWhereInput | SlideHistoryScalarWhereInput[]
    OR?: SlideHistoryScalarWhereInput[]
    NOT?: SlideHistoryScalarWhereInput | SlideHistoryScalarWhereInput[]
    id?: UuidFilter<"SlideHistory"> | string
    slideId?: UuidFilter<"SlideHistory"> | string
    htmlContent?: StringFilter<"SlideHistory"> | string
    markdownSource?: StringNullableFilter<"SlideHistory"> | string | null
    metadata?: JsonFilter<"SlideHistory">
    version?: IntFilter<"SlideHistory"> | number
    createdAt?: DateTimeFilter<"SlideHistory"> | Date | string
    createdBy?: StringNullableFilter<"SlideHistory"> | string | null
    changeSummary?: StringNullableFilter<"SlideHistory"> | string | null
  }

  export type SlideCreateWithoutHistoryInput = {
    id?: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    presentation: PresentationCreateNestedOneWithoutSlidesInput
  }

  export type SlideUncheckedCreateWithoutHistoryInput = {
    id?: string
    presentationId: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SlideCreateOrConnectWithoutHistoryInput = {
    where: SlideWhereUniqueInput
    create: XOR<SlideCreateWithoutHistoryInput, SlideUncheckedCreateWithoutHistoryInput>
  }

  export type SlideUpsertWithoutHistoryInput = {
    update: XOR<SlideUpdateWithoutHistoryInput, SlideUncheckedUpdateWithoutHistoryInput>
    create: XOR<SlideCreateWithoutHistoryInput, SlideUncheckedCreateWithoutHistoryInput>
    where?: SlideWhereInput
  }

  export type SlideUpdateToOneWithWhereWithoutHistoryInput = {
    where?: SlideWhereInput
    data: XOR<SlideUpdateWithoutHistoryInput, SlideUncheckedUpdateWithoutHistoryInput>
  }

  export type SlideUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    presentation?: PresentationUpdateOneRequiredWithoutSlidesNestedInput
  }

  export type SlideUncheckedUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    presentationId?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PresentationCreateWithoutDesignGuidesInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideCreateNestedManyWithoutPresentationInput
  }

  export type PresentationUncheckedCreateWithoutDesignGuidesInput = {
    id?: string
    title: string
    description?: string | null
    designGuide?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    clientId?: string | null
    status?: string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUncheckedCreateNestedManyWithoutPresentationInput
  }

  export type PresentationCreateOrConnectWithoutDesignGuidesInput = {
    where: PresentationWhereUniqueInput
    create: XOR<PresentationCreateWithoutDesignGuidesInput, PresentationUncheckedCreateWithoutDesignGuidesInput>
  }

  export type PresentationUpsertWithoutDesignGuidesInput = {
    update: XOR<PresentationUpdateWithoutDesignGuidesInput, PresentationUncheckedUpdateWithoutDesignGuidesInput>
    create: XOR<PresentationCreateWithoutDesignGuidesInput, PresentationUncheckedCreateWithoutDesignGuidesInput>
    where?: PresentationWhereInput
  }

  export type PresentationUpdateToOneWithWhereWithoutDesignGuidesInput = {
    where?: PresentationWhereInput
    data: XOR<PresentationUpdateWithoutDesignGuidesInput, PresentationUncheckedUpdateWithoutDesignGuidesInput>
  }

  export type PresentationUpdateWithoutDesignGuidesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUpdateManyWithoutPresentationNestedInput
  }

  export type PresentationUncheckedUpdateWithoutDesignGuidesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    designGuide?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    metadata?: JsonNullValueInput | InputJsonValue
    slides?: SlideUncheckedUpdateManyWithoutPresentationNestedInput
  }

  export type SlideCreateManyPresentationInput = {
    id?: string
    slideOrder: number
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignGuideCreateManyPresentationInput = {
    id?: string
    guideContent: JsonNullValueInput | InputJsonValue
    mcpSessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SlideUpdateWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    history?: SlideHistoryUpdateManyWithoutSlideNestedInput
  }

  export type SlideUncheckedUpdateWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    history?: SlideHistoryUncheckedUpdateManyWithoutSlideNestedInput
  }

  export type SlideUncheckedUpdateManyWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slideOrder?: IntFieldUpdateOperationsInput | number
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignGuideUpdateWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignGuideUncheckedUpdateWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignGuideUncheckedUpdateManyWithoutPresentationInput = {
    id?: StringFieldUpdateOperationsInput | string
    guideContent?: JsonNullValueInput | InputJsonValue
    mcpSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SlideHistoryCreateManySlideInput = {
    id?: string
    htmlContent: string
    markdownSource?: string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version: number
    createdAt?: Date | string
    createdBy?: string | null
    changeSummary?: string | null
  }

  export type SlideHistoryUpdateWithoutSlideInput = {
    id?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SlideHistoryUncheckedUpdateWithoutSlideInput = {
    id?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SlideHistoryUncheckedUpdateManyWithoutSlideInput = {
    id?: StringFieldUpdateOperationsInput | string
    htmlContent?: StringFieldUpdateOperationsInput | string
    markdownSource?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: JsonNullValueInput | InputJsonValue
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeSummary?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}