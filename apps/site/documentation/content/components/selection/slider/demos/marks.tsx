import { Slider } from '@dotm4x/ui'

export default function Marks() {
  return <Slider label="Brightness" defaultValue={50} step={10} markInterval={25} />
}
