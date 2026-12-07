import { InputField, SingleSelectField, DateField, MultiSelectField, TextAreaField, Button, ModalActions } from 'common'
import { Labels, Placeholders, ButtonText } from 'constant'
import { FormikProps, Formik, Form } from 'formik'
import { InitialValueProps } from 'types'
import { convertMinToString, convertStringToMin } from 'utils'
import { MovieSchema, types, allGenres } from './MediaForm.data'
import { FormContainer, FormGrid, FormCell, StyledHttp } from './MediaForm.styles'
import { MediaFormProps } from './MediaForm.types'

export const MediaForm = ({ initialValues, handleSubmit }: MediaFormProps) => {
  const handleRunTimeBlur = (e: React.FocusEvent<HTMLInputElement>, props: FormikProps<InitialValueProps>) => {
    const result = convertMinToString(props.values['runtime'])
    props.setFieldValue('runtime', result, false)
    props.handleBlur(e)
  }

  const handleRunTimeFocus = (props: FormikProps<InitialValueProps>) => {
    const result = convertStringToMin(props.values['runtime'])
    props.setFieldValue('runtime', result, false)
  }
  return (
    <FormContainer>
      <Formik initialValues={initialValues} validationSchema={MovieSchema} onSubmit={handleSubmit}>
        {props => (
          <Form role="form">
            {/* Short fields side by side, so the whole form fits on the screen without scrolling. */}
            <FormGrid>
              <FormCell area="title">
                <InputField labelName={Labels.TITLE} name={Labels.TITLE} placeholder={Placeholders.MEDIA_TITLE} selectValues={props.values['title']} />
              </FormCell>
              <FormCell area="type">
                <SingleSelectField
                  labelName={Labels.MEDIA_TYPE}
                  name={Labels.MEDIATYPE}
                  selectItems={types}
                  selectValues={props.values['typeOfShow']}
                  setSelectValues={(values: string) => {
                    props.setFieldValue('typeOfShow', values)
                  }}
                />
              </FormCell>
              <FormCell area="genre">
                <MultiSelectField
                  labelName={Labels.GENRE}
                  name={Labels.GENRE}
                  selectItems={allGenres}
                  selectValues={props.values['genre']}
                  setSelectValues={(values: string[]) => {
                    props.setFieldValue('genre', values)
                  }}
                />
              </FormCell>
              <FormCell area="date">
                <DateField labelName={Labels.RELEASE_DATE} name={Labels.RELEASEDATE} placeholder={Placeholders.SELECT_DATE} selectValues={props.values['releaseDate']} />
              </FormCell>
              <FormCell area="runtime">
                <InputField
                  labelName={Labels.RUNTIME}
                  name={Labels.RUNTIME}
                  placeholder={Placeholders.MINUTES}
                  selectValues={props.values['runtime']}
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) => handleRunTimeBlur(e, props)}
                  onFocus={() => handleRunTimeFocus(props)}
                />
              </FormCell>
              <FormCell area="rating">
                <InputField labelName={Labels.RATING} name={Labels.RATING} placeholder={Labels.RATING} selectValues={`${props.values['rating']}`} step="0.1" type="number" />
              </FormCell>
              <FormCell area="poster">
                <StyledHttp labelName={Labels.IMAGE_URL} name={Labels.IMAGEURL} placeholder={Placeholders.HTTP} selectValues={props.values['posterUrl']} />
              </FormCell>
              <FormCell area="backdrop">
                <StyledHttp labelName={Labels.BACKGROUND_URL} name={Labels.BACKGROUNDURL} placeholder={Placeholders.HTTP} selectValues={props.values['backgroundUrl']} />
              </FormCell>
              <FormCell area="tagline">
                <InputField labelName={Labels.TAGLINE} name={Labels.TAGLINE} placeholder={Labels.TAGLINE} selectValues={props.values['tagline']} />
              </FormCell>
              <FormCell area="overview">
                <TextAreaField labelName={Labels.OVERVIEW} name={Labels.OVERVIEW} placeholder={Placeholders.DESCRIPTION} />
              </FormCell>
            </FormGrid>
            <ModalActions>
              <Button color="empty" type="reset">
                {ButtonText.RESET}
              </Button>
              <Button type="submit">{ButtonText.SUBMIT}</Button>
            </ModalActions>
          </Form>
        )}
      </Formik>
    </FormContainer>
  )
}
