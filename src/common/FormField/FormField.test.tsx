import { Formik } from 'formik'
import { render, screen } from 'test-utils'
import { FormField } from '.'

describe('FormField ', () => {
  beforeEach(() => {
    render(
      <Formik
        initialValues={{ username: '' }}
        onSubmit={values => {
          console.log(values)
        }}
      >
        <FormField labelName="USERNAME" name="username">
          <input name="username" />
        </FormField>
      </Formik>
    )
  })

  it('renders without crashing', async () => {
    // The label names its field.
    const fieldElement = await screen.findByLabelText(/username/i)

    expect(fieldElement).toBeInTheDocument()
  })
})
