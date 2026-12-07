import { Input, Button } from 'common'
import { Constants, ButtonText } from 'constant'
import { useShowContext } from 'helper'
import { useState } from 'react'
import { SearchBarContainer } from './Search.styles'

export const Search = () => {
  const [searchInput, setSearchInput] = useState('')

  const { setShowsProps } = useShowContext()

  const searchShows = (event: React.SyntheticEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setShowsProps(prev => ({ ...prev, title: searchInput, page: '1' }))
  }

  const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setSearchInput(value)
    // An emptied field (deleted text or the × of the field) brings back every show at once, no need for Search.
    if (!value.trim()) setShowsProps(prev => (prev.title ? { ...prev, title: '', page: '1' } : prev))
  }

  return (
    <SearchBarContainer role="form">
      <Input type="search" name={Constants.SEARCH} aria-label={Constants.SEARCH_PLACEHOLDER} placeholder={Constants.SEARCH_PLACEHOLDER} value={searchInput} onChange={changeInput} />
      <Button onClick={searchShows} size="large">
        {ButtonText.SEARCH}
      </Button>
    </SearchBarContainer>
  )
}
