import React from 'react'

type Props = {
  theme: string,
  onChange: (theme: string) => void,
}

export default function ThemeSwitcher({ onChange }: Props) {
  const themes = ['standard', 'light', 'darker']

  return (
    <div className="flex justify-end p-5">
      {themes.map((t) => (
        <button
          key={t}
          className={`color-theme w-[35px] h-[35px] mr-3 rounded-4xl border-[1px] border-white ${t}`}
          onClick={() => onChange(t)}
        ></button>
      ))}
    </div>
  )
}
