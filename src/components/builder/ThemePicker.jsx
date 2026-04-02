import { THEME_KEYS, THEME_META } from '../../data/themes'
import { Label } from '../ui/Label'
import { Select } from '../ui/Select'

export function ThemePicker({ value, onChange, id = 'theme-picker' }) {
  return (
    <div className="min-w-0 flex-1 sm:max-w-xs">
      <Label htmlFor={id} className="sr-only">
        Theme
      </Label>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm font-medium"
      >
        {THEME_KEYS.map((key) => (
          <option key={key} value={key}>
            {THEME_META[key]?.label || key}
          </option>
        ))}
      </Select>
    </div>
  )
}
