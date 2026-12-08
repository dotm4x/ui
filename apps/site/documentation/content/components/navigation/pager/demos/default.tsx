import { Pager } from '@dotm4x/ui'

export default function Default() {
  return (
    <Pager
      previous={{ href: '#', label: 'Installation' }}
      next={{ href: '#', label: 'Components' }}
    />
  )
}
