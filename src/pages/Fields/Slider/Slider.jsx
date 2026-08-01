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
  minMaxExampleData,
  stepExampleData,
  requiredExampleData,
  errorMessageExampleData,
  disabledExampleData,
  defaultValueExampleData,
  gridExampleData,
  styleExampleData,
  labelStyleExampleData,
  sizeExampleData,
  fullExampleData
} from './example';

import {
  basicSnippet,
  basicFullCode,
  minMaxSnippet,
  minMaxFullCode,
  stepSnippet,
  stepFullCode,
  requiredSnippet,
  requiredFullCode,
  errorMessageSnippet,
  errorMessageFullCode,
  disabledSnippet,
  disabledFullCode,
  defaultValueSnippet,
  defaultValueFullCode,
  gridSnippet,
  gridFullCode,
  styleSnippet,
  styleFullCode,
  labelStyleSnippet,
  labelStyleFullCode,
  sizeSnippet,
  sizeFullCode,
  fullExampleSnippet,
  fullExampleCode
} from './codeExample';

import { propsData } from './props';
import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

function SliderField() {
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
          Slider Fields are rendered when the field type is set to
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            "slider"
          </Typography>
          .
        </Typography>

        <Typography
          sx={{
            mt: 2,
            lineHeight: 1.9
          }}
        >
          By default, the slider ranges from
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            min=0
          </Typography>
          to
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            max=100
          </Typography>
          with a
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            step=1
          </Typography>
          . The selected value is shown next to the track.
        </Typography>

        <LivePreview>
          <Box sx={{ width: '100%', maxWidth: 450 }}>
            <Form data={basicExampleData} />
          </Box>
        </LivePreview>

        <CodeBlock
          language="jsx"
          snippet={basicSnippet}
          fullCode={basicFullCode}
        />

        <InfoCallout>
          Like all Form Library fields, Slider Fields support validation,
          responsive layouts, styling customization, initial values,
          disabled states, and conditional rendering.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="properties"
        title="Range Properties"
      >
        <PropertyExample
          title="min"
          description="Defines the minimum value allowed on the slider."
          previewData={minMaxExampleData}
          snippet={minMaxSnippet}
          fullCode={minMaxFullCode}
          note='The slider cannot go below the value specified by min.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="max"
          description="Defines the maximum value allowed on the slider."
          previewData={minMaxExampleData}
          snippet={minMaxSnippet}
          fullCode={minMaxFullCode}
          note='The slider cannot go above the value specified by max.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="step"
          description="Sets the interval between selectable values on the slider."
          previewData={stepExampleData}
          snippet={stepSnippet}
          fullCode={stepFullCode}
          note='In this example, the rating can be changed in increments of 0.5.'
        >
        </PropertyExample>

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="validation"
        title="Validation Properties"
      >
        <PropertyExample
          title="required"
          description="Marks the slider field as mandatory."
          previewData={requiredExampleData}
          snippet={requiredSnippet}
          fullCode={requiredFullCode}
          note='Default validation message: This is a required field.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="errorMessage"
          description="Customize the validation message displayed when the value is not set."
          previewData={errorMessageExampleData}
          snippet={errorMessageSnippet}
          fullCode={errorMessageFullCode}
          note='Example: Please set the volume.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="disabled"
          description="Display the slider while preventing changes."
          previewData={disabledExampleData}
          snippet={disabledSnippet}
          fullCode={disabledFullCode}
          note='The current value remains visible but cannot be modified.'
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
          snippet={gridSnippet}
          fullCode={gridFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="style"
          description="Apply custom styling directly to the slider field."
          previewData={styleExampleData}
          snippet={styleSnippet}
          fullCode={styleFullCode}
        />
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="labelStyle"
          description="Apply styling to the field label."
          previewData={labelStyleExampleData}
          snippet={labelStyleSnippet}
          fullCode={labelStyleFullCode}
        />
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="size"
          description="Apply a predefined size variant to the slider field."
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
          description="This example demonstrates min, max, step, validation, styling, and grid layout working together."
          previewData={fullExampleData}
          snippet={fullExampleSnippet}
          fullCode={fullExampleCode}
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

export default SliderField;

