import { Box, Divider, Typography } from '@mui/material';
import { Form } from 'skemvora';

import {
  PageHeader,
  ContentSection,
  PropertyExample,
  PropsSection,
  InfoCallout,
  ChipGroup
} from '../../../components/Customs';

import {
  overviewContent,
  relatedDocs,
  nextStepContent
} from './content';

import {
  basicExampleData,
  requiredExampleData,
  errorMessageExampleData,
  disabledExampleData,
  gridExampleData,
  styleExampleData,
  labelStyleExampleData,
  defaultValueExampleData,
  sizeExampleData,
  fullExampleData
} from './example';

import {
  radioBasicSnippet,
  radioBasicFullCode,
  radioOptionsSnippet,
  radioOptionsFullCode,
  radioRequiredSnippet,
  radioRequiredFullCode,
  radioErrorMessageSnippet,
  radioErrorMessageFullCode,
  radioDisabledSnippet,
  radioDisabledFullCode,
  radioGridSnippet,
  radioGridFullCode,
  radioStyleSnippet,
  radioStyleFullCode,
  radioLabelStyleSnippet,
  radioLabelStyleFullCode,
  radioFullExampleSnippet,
  radioFullExampleCode,
  sizeSnippet,
  sizeFullCode,
  defaultValueSnippet,
  defaultValueFullCode
} from './codeExample';

import { propsData } from './props';
import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

function RadioGroupField() {
  return (
    <Box sx={{ pb: 8, maxWidth: '1000px', mx: 'auto' }}>
      <PageHeader
        title={overviewContent.title}
        description={overviewContent.description}
        details={overviewContent.details}
      />
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="basic-example"
        title="Basic Example (Mandatory Properties)"
      >
        <Typography>
          Radio Group Fields are rendered when the field type is set to
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            "radio"
          </Typography>
          .
        </Typography>

        <LivePreview>
          <Box sx={{ width: '100%', maxWidth: 500 }}>
            <Form data={basicExampleData} />
          </Box>
        </LivePreview>

        <CodeBlock
          language="jsx"
          snippet={radioBasicSnippet}
          fullCode={radioBasicFullCode}
        />

        <PropertyExample
          title="options"
          description="Defines the available choices displayed inside the radio group."
          snippet={radioOptionsSnippet}
          fullCode={radioOptionsFullCode}
          note="The user can select only one option from the available choices."
        >
        </PropertyExample>

        <InfoCallout>
          Like all Form Library fields, Radio Group Fields support validation,
          responsive layouts, styling customization, disabled states, and
          conditional rendering.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="properties"
        title="Validation Properties"
      >
        <PropertyExample
          title="required"
          description="Marks the radio group field as mandatory."
          previewData={requiredExampleData}
          snippet={radioRequiredSnippet}
          fullCode={radioRequiredFullCode}
          note='Default validation message: This is a required field.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="errorMessage"
          description="Customize the validation message displayed when no option is selected."
          previewData={errorMessageExampleData}
          snippet={radioErrorMessageSnippet}
          fullCode={radioErrorMessageFullCode}
          note='Example: Please select an option.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="disabled"
          description="Display the radio group while preventing selection changes."
          previewData={disabledExampleData}
          snippet={radioDisabledSnippet}
          fullCode={radioDisabledFullCode}
          note='The options remain visible but cannot be changed.'
        >
        </PropertyExample>

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="styling"
        title="Styling Properties"
      >
        <PropertyExample
          title="grid"
          description="Control how the field is displayed within responsive layouts."
          previewData={gridExampleData}
          snippet={radioGridSnippet}
          fullCode={radioGridFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="style"
          description="Apply custom styling directly to the radio group field."
          previewData={styleExampleData}
          snippet={radioStyleSnippet}
          fullCode={radioStyleFullCode}
        />
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="labelStyle"
          description="Apply styling to the field label."
          previewData={labelStyleExampleData}
          snippet={radioLabelStyleSnippet}
          fullCode={radioLabelStyleFullCode}        />
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="size"
          description="Apply a predefined size variant to the radio group field."
          previewData={sizeExampleData}
          snippet={sizeSnippet}
          fullCode={sizeFullCode}
          note='Supported variants: small, medium, large.'
        />

        <InfoCallout>
          Field-level styles override global form styles.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />
      <ContentSection
        id="values"
        title="Initial Value Properties"
      >
        <PropertyExample
          title="defaultValue"
          description="Sets an initial value that is displayed when the field first renders."
          previewData={defaultValueExampleData}
          snippet={defaultValueSnippet}
          fullCode={defaultValueFullCode}
        >
        </PropertyExample>

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="full-example"
        title="Full Example"
      >

        <PropertyExample
          description="This example demonstrates options, validation, styling, and responsive layouts working together."
          previewData={fullExampleData}
          snippet={radioFullExampleSnippet}
          fullCode={radioFullExampleCode}
        />

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <PropsSection
        id="supported-properties"
        title="Supported Properties"
        data={propsData}
      />
      <Divider sx={{ my: 2 }} />


      <ContentSection
        id="related-documentation"
        title="Related Documentation"
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2
          }}
        >
          Components
        </Typography>

        <ChipGroup items={relatedDocs.components} />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mt: 4,
            mb: 2
          }}
        >
          Other Fields
        </Typography>

        <ChipGroup items={relatedDocs.fields} />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mt: 4,
            mb: 2
          }}
        >
          Advanced Features
        </Typography>

        <ChipGroup items={relatedDocs.features} />
      </ContentSection>

      <ContentSection
        id="next-step"
        title="Next Step"
      >
        <InfoCallout>
          {nextStepContent.description}
        </InfoCallout>
      </ContentSection>

    </Box>
  );
}

export default RadioGroupField;

