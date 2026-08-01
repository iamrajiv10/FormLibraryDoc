import { Box, Divider, Typography } from '@mui/material';
import { Form } from 'skemvora';

import {
  PageHeader,
  ContentSection,
  PropertyExample,
  PropsSection,
  CodeSection,
  InfoCallout,
  ChipGroup,
  ContentBlock
} from '../../../components/Customs';

import {
  overviewContent,
  relatedDocs,
  nextStepContent
} from './content';

import {
  basicExampleData,
  contentExampleData,
  variantExampleData,
  textAlignExampleData,
  styleExampleData,
  classNameExampleData,
  gridExampleData,
  conditionExampleData,
  fullExampleData
} from './example';

import {
  basicSnippet,
  basicFullCode,
  contentSnippet,
  contentFullCode,
  variantSnippet,
  variantFullCode,
  textAlignSnippet,
  textAlignFullCode,
  styleSnippet,
  styleFullCode,
  classNameSnippet,
  classNameFullCode,
  gridSnippet,
  gridFullCode,
  conditionSnippet,
  conditionFullCode,
  fieldStylingSnippet,
  fieldStylingFullCode,
  globalStylingSnippet,
  globalStylingFullCode,
  fullExampleSnippet,
  fullExampleCode
} from './codeExample';

import { propsData } from './props';
import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

function ContentField() {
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
          Content Fields are rendered when the field type is set to
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            "content"
          </Typography>
          .
        </Typography>

        <LivePreview>
          <Box sx={{ width: '100%', maxWidth: 400 }}>
            <Form data={basicExampleData} />
          </Box>
        </LivePreview>

        <CodeBlock
          language="jsx"
          snippet={basicSnippet}
          fullCode={basicFullCode}
        />

        <PropertyExample
          title="content"
          description="Defines the text or message displayed inside the form."
          previewData={contentExampleData}
          snippet={contentSnippet}
          fullCode={contentFullCode}
        >
        </PropertyExample>

        <InfoCallout>
          Content Field does not collect user input and does not contribute
          any value to the submitted form data.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="properties"
        title="Properties"
      >
        <PropertyExample
          title="variant"
          description="Controls the visual type of the content (heading, subHeading, text)."
          previewData={variantExampleData}
          snippet={variantSnippet}
          fullCode={variantFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="textAlign"
          description="Controls content alignment (left, center, right)."
          previewData={textAlignExampleData}
          snippet={textAlignSnippet}
          fullCode={textAlignFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="style"
          description="Allows custom inline styling for a specific content block."
          previewData={styleExampleData}
          snippet={styleSnippet}
          fullCode={styleFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="className"
          description="Allows users to apply their own CSS class."
          previewData={classNameExampleData}
          snippet={classNameSnippet}
          fullCode={classNameFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="grid"
          description="Supports the existing responsive grid system."
          previewData={gridExampleData}
          snippet={gridSnippet}
          fullCode={gridFullCode}
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="condition"
          description="Allows Content Field to appear conditionally."
          previewData={conditionExampleData}
          snippet={conditionSnippet}
          fullCode={conditionFullCode}
        >
        </PropertyExample>

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="styling"
        title="Styling Support"
      >
        <Typography>
          Content Field supports global styling using{' '}
          <Typography
            component="span"
            sx={{ fontFamily: 'monospace' }}
          >
            formStyles
          </Typography>
          .
        </Typography>

        <CodeSection
          title="Field Styling"
          snippet={fieldStylingSnippet}
          fullCode={fieldStylingFullCode}
        />

        <CodeSection
          title="Global Styling"
          snippet={globalStylingSnippet}
          fullCode={globalStylingFullCode}
        />

        <InfoCallout>
          Styling priority: Default Library CSS → formStyles → field.style
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="important-behavior"
        title="Important Behavior"
      >
        <ContentBlock>
          Content Field:
          <br />
          ✓ Form rendering
          <br />
          ✓ Conditional logic
          <br />
          ✓ Grid layout
          <br />
          ✓ Styling system
          <br />
          <br />
          Does not support:
          <br />
          ✗ Validation
          <br />
          ✗ Form values
          <br />
          ✗ Submission payload
          <br />
          <br />
          Explain: Content Field is a display-only component inside the form schema.
        </ContentBlock>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="full-example"
        title="Full Example"
      >

        <PropertyExample
          description="This example demonstrates how Content Fields combine with regular input fields inside a schema-driven form."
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

export default ContentField;

