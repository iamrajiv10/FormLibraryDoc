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
  addButtonPositionExampleData,
  deleteButtonPositionExampleData,
  gridExampleData,
  requiredExampleData,
  initialValuesExampleData,
  fullExampleData
} from './example';

import {
  basicSnippet,
  basicFullCode,
  addButtonPositionSnippet,
  addButtonPositionFullCode,
  deleteButtonPositionSnippet,
  deleteButtonPositionFullCode,
  gridSnippet,
  gridFullCode,
  requiredSnippet,
  requiredFullCode,
  initialValuesSnippet,
  initialValuesFullCode,
  fullExampleSnippet,
  fullExampleCode
} from './codeExample';

import { propsData } from './props';
import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

function RepeatableGroup() {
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
          Repeatable Group is rendered when the field type is set to
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            "repeatableGroup"
          </Typography>
          .
        </Typography>

        <Typography
          sx={{
            mt: 2,
            lineHeight: 1.9
          }}
        >
          A Repeatable Group contains a set of{' '}
          <Typography
            component="span"
            sx={{
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            fields
          </Typography>{' '}
          that can be added or removed dynamically. Instead of creating
          duplicate fields manually, developers define one group structure and
          users can create multiple entries.
        </Typography>

        <LivePreview>
          <Box sx={{ width: '100%', maxWidth: 520 }}>
            <Form data={basicExampleData} />
          </Box>
        </LivePreview>

        <CodeBlock
          language="jsx"
          snippet={basicSnippet}
          fullCode={basicFullCode}
        />

        <InfoCallout>
          Like all Form Library fields, Repeatable Groups support validation,
          responsive layouts, styling customization, initial values, disabled
          states, and conditional rendering.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="properties"
        title="Group Properties"
      >
        <PropertyExample
          title="addButtonPosition"
          description="Controls where the add button is placed inside the group."
          previewData={addButtonPositionExampleData}
          snippet={addButtonPositionSnippet}
          fullCode={addButtonPositionFullCode}
          note='Supported positions: header-left, header-right, bottom-left, bottom-right.'
        >
        </PropertyExample>
        <Divider sx={{ my: 2 }} />

        <PropertyExample
          title="deleteButtonPosition"
          description="Controls where the delete button is placed inside the group."
          previewData={deleteButtonPositionExampleData}
          snippet={deleteButtonPositionSnippet}
          fullCode={deleteButtonPositionFullCode}
          note='Supported positions: header-left, header-right, bottom-left, bottom-right.'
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
          description="Fields inside the group can be marked as mandatory. Each added group is validated separately."
          previewData={requiredExampleData}
          snippet={requiredSnippet}
          fullCode={requiredFullCode}
          note='Default validation message: This is a required field.'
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
          description="Control how each field inside the group is displayed within responsive layouts."
          previewData={gridExampleData}
          snippet={gridSnippet}
          fullCode={gridFullCode}
          note='The same responsive grid layout is applied to every repeated entry.'
        >
        </PropertyExample>

        <InfoCallout>
          Field-level styles override global form styles.
        </InfoCallout>
      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="initial-values"
        title="Initial Value Properties"
      >
        <PropertyExample
          title="initialValues"
          description="Existing data can be loaded into repeatable sections. Multiple groups can be prefilled."
          previewData={initialValuesExampleData}
          snippet={initialValuesSnippet}
          fullCode={initialValuesFullCode}
        >
        </PropertyExample>

      </ContentSection>
      <Divider sx={{ my: 2 }} />

      <ContentSection
        id="full-example"
        title="Full Example"
      >

        <PropertyExample
          description="This example demonstrates a complete education history form with add/delete buttons, grid layout, and validation working together."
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

export default RepeatableGroup;

