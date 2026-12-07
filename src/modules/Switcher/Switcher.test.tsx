import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { render, screen } from 'test-utils'
import { Switcher } from '.'

const Options = () => {
  const [selected, setSelected] = useState('Anyone')
  return <Switcher options={['Everyone', 'Anyone']} name="any" selected={selected} onSelect={setSelected} renderItem={option => <span>{option}</span>} />
}

it('selects the option that is clicked', async () => {
  render(<Options />)

  const everyone = await screen.findByRole('radio', { name: 'Everyone' })
  expect(screen.getByRole('radio', { name: 'Anyone' })).toBeChecked()

  await userEvent.click(screen.getByText('Everyone'))

  expect(everyone).toBeChecked()
  expect(screen.getAllByRole('radio')).toHaveLength(2)
})
