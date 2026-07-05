import clsx from "clsx"

export const RadialGLow = () =>{
    return(
        <>
        {/* Radial Glow - esquerda */}
      <div
        className={clsx(
          'absolute -left-32 top-1/2 -translate-y-1/2',
          'w-96 h-96 rounded-full',
          'bg-blue-500/10 dark:bg-blue-500/5',
          'blur-3xl pointer-events-none',
        )}
      />

      {/* Radial Glow - direita */}
      <div
        className={clsx(
          'absolute -right-32 top-1/2 -translate-y-1/2',
          'w-96 h-96 rounded-full',
          'bg-teal-500/10 dark:bg-teal-500/5',
          'blur-3xl pointer-events-none',
        )}
      />
        </>
    )
}