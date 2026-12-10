import { SearchField } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [query, setQuery] = useState('')

  return (
    <SearchField placeholder="Search the documentation" value={query} onValueChange={setQuery} />
  )
}
