import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { Form } from 'skemvora';

import {
  PageHeader,
  ContentSection,
  ContentBlock,
  BulletList,
  InfoCallout,
  ChipGroup,
  PropsSection,
  PropsTable,
  PropertyExample
} from '../../../components/Customs';

import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

import {
  overviewContent,
  whyUseFormContent,
  importContent,
  basicExampleContent,
  fieldConfigurationContent,
  fieldTypesContent,
  submitContent,
  changeContent,
  validationContent,
  initialValuesContent,
  disabledFieldsContent,
  gridContent,
  stylingContent,
  buttonsContent,
  relatedDocs,
  nextStepContent
} from './content';

import {
  basicFormData,
  validationFormData,
  initialValuesFormData,
  disabledFieldsFormData,
  gridFormData,
  styledFormData
} from './example';

import {
  importSnippet,
  importFullCode,
  basicExampleSnippet,
  basicExampleFullCode,
  fieldConfigurationSnippet,
  fieldConfigurationFullCode,
  submitSnippet,
  submitFullCode,
  submitResponseSnippet,
  submitResponseFullCode,
  onChangeSnippet,
  onChangeFullCode,
  validationSnippet,
  validationFullCode,
  initialValueSnippet,
  initialValueFullCode,
  disabledFieldSnippet,
  disabledFieldFullCode,
  gridLayoutSnippet,
  gridLayoutFullCode,
  globalStylingSnippet,
  globalStylingFullCode,
  fieldLevelStylingSnippet,
  fieldLevelStylingFullCode,
  customButtonsSnippet,
  customButtonsFullCode
} from './codeExample';

import {
  propsData,
  fieldPropertiesData,
  fieldTypesData
} from './props';

const FormPage = () => {
  return (
    <Box
      sx={{
        pb: 8,
        maxWidth: '1000px',
        mx: 'auto'
      }}
    >
      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <PageHeader
        title={overviewContent.title}
        description={overviewContent.description}
        details={overviewContent.details}
      />

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          WHY USE FORM
      ========================================== */}

      <ContentSection
        id="why-use-form"
        title={whyUseFormContent.title}
      >
        <ContentBlock>
          {whyUseFormContent.description}
        </ContentBlock>

        <BulletList items={whyUseFormContent.items} />

        <ContentBlock>
          {whyUseFormContent.conclusion}
        </ContentBlock>

        <InfoCallout>
          Form Library is fully schema-driven. Just define the data array and
          the Form component builds the entire form for you.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          BASIC EXAMPLE
      ========================================== */}

      <ContentSection
        id="basic-example"
        title={basicExampleContent.title}
      >
        <Typography>
          Form components are rendered by passing a
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            data
          </Typography>
          array of field configuration objects to the
          <Typography
            component="span"
            sx={{
              mx: 1,
              fontFamily: 'monospace',
              color: 'primary.main'
            }}
          >
            Form
          </Typography>
          component.
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2,
            mt: 3
          }}
        >
          Live Preview
        </Typography>

        <LivePreview>
          <Box
            sx={{
              width: '100%',
              maxWidth: 500
            }}
          >
            <Form data={basicFormData} />
          </Box>
        </LivePreview>

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Code Example
          </Typography>

          <CodeBlock
            language="jsx"
            snippet={basicExampleSnippet}
            fullCode={basicExampleFullCode}
          />
        </Box>

        <InfoCallout>
          {basicExampleContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          IMPORT
      ========================================== */}

      <ContentSection
        id="import"
        title={importContent.title}
      >
        <ContentBlock>
          {importContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={importSnippet}
          fullCode={importFullCode}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          FIELD CONFIGURATION
      ========================================== */}

      <ContentSection
        id="field-configuration"
        title={fieldConfigurationContent.title}
      >
        <ContentBlock>
          {fieldConfigurationContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={fieldConfigurationSnippet}
          fullCode={fieldConfigurationFullCode}
        />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Common Field Properties
          </Typography>

          <PropsTable data={fieldPropertiesData} />
        </Box>

        <InfoCallout>
          {fieldConfigurationContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          FIELD TYPES
      ========================================== */}

      <ContentSection
        id="field-types"
        title={fieldTypesContent.title}
      >
        <ContentBlock>
          {fieldTypesContent.description}
        </ContentBlock>

        <PropsTable data={fieldTypesData.map((row) => ({
          property: row.type,
          type: 'string',
          required: '—',
          description: row.description
        }))} />

        <InfoCallout>
          Each field type includes its own documentation page with examples
          and configuration options.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          FORM SUBMISSION
      ========================================== */}

      <ContentSection
        id="on-submit"
        title={submitContent.title}
      >
        <ContentBlock>
          {submitContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={submitSnippet}
          fullCode={submitFullCode}
        />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Returned Data
          </Typography>

          <CodeBlock
            language="json"
            snippet={submitResponseSnippet}
            fullCode={submitResponseFullCode}
          />
        </Box>

        <InfoCallout>
          {submitContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          TRACK CHANGES
      ========================================== */}

      <ContentSection
        id="on-change"
        title={changeContent.title}
      >
        <ContentBlock>
          {changeContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={onChangeSnippet}
          fullCode={onChangeFullCode}
        />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Common Use Cases
          </Typography>

          <BulletList items={changeContent.useCases} />
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          VALIDATION
      ========================================== */}

      <ContentSection
        id="validation"
        title={validationContent.title}
      >
        <ContentBlock>
          {validationContent.description}
        </ContentBlock>

        <PropertyExample
          title="required"
          description="Marks a field as mandatory. Submission is blocked until the field has a value."
          previewData={validationFormData}
          snippet={validationSnippet}
          fullCode={validationFullCode}
          note={`Default validation message: ${validationContent.errorMessage}`}
        />

        <InfoCallout>
          Set a custom errorMessage on the field to override the default
          validation message.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          INITIAL VALUES
      ========================================== */}

      <ContentSection
        id="initial-values"
        title={initialValuesContent.title}
      >
        <ContentBlock>
          {initialValuesContent.description}
        </ContentBlock>

        <PropertyExample
          title="initialValues"
          description="Pre-fill the whole form using a name/value object passed to the Form component."
          previewData={initialValuesFormData}
          snippet={initialValueSnippet}
          fullCode={initialValueFullCode}
          note="Values passed via initialValues take precedence over field-level defaultValue."
        />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Common Use Cases
          </Typography>

          <BulletList items={initialValuesContent.useCases} />
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          DISABLED FIELDS
      ========================================== */}

      <ContentSection
        id="disabled-fields"
        title={disabledFieldsContent.title}
      >
        <ContentBlock>
          {disabledFieldsContent.description}
        </ContentBlock>

        <PropertyExample
          title="disabled"
          description="Display a field in a read-only state while keeping its value visible."
          previewData={disabledFieldsFormData}
          snippet={disabledFieldSnippet}
          fullCode={disabledFieldFullCode}
        />

        <InfoCallout>
          {disabledFieldsContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          GRID LAYOUT
      ========================================== */}

      <ContentSection
        id="grid-layout"
        title={gridContent.title}
      >
        <ContentBlock>
          {gridContent.description}
        </ContentBlock>

        <PropertyExample
          title="grid"
          description="Control how each field is positioned within responsive layouts."
          previewData={gridFormData}
          snippet={gridLayoutSnippet}
          fullCode={gridLayoutFullCode}
          note={gridContent.conclusion}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          STYLING
      ========================================== */}

      <ContentSection
        id="styling"
        title={stylingContent.title}
      >
        <ContentBlock>
          {stylingContent.description}
        </ContentBlock>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2
          }}
        >
          Global Styling (formStyles)
        </Typography>

        <CodeBlock
          language="jsx"
          snippet={globalStylingSnippet}
          fullCode={globalStylingFullCode}
        />

        <Box sx={{ mt: 3, mb: 4 }}>
          <BulletList items={stylingContent.globalUseCases} />
        </Box>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2
          }}
        >
          Field-Level Styling
        </Typography>

        <CodeBlock
          language="jsx"
          snippet={fieldLevelStylingSnippet}
          fullCode={fieldLevelStylingFullCode}
        />

        <PropertyExample
          title="style"
          description="Apply custom styling directly to a field using the style and labelStyle properties."
          previewData={styledFormData}
          snippet={fieldLevelStylingSnippet}
          fullCode={fieldLevelStylingFullCode}
        />

        <InfoCallout>
          {stylingContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          CUSTOM BUTTONS
      ========================================== */}

      <ContentSection
        id="custom-buttons"
        title={buttonsContent.title}
      >
        <ContentBlock>
          {buttonsContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={customButtonsSnippet}
          fullCode={customButtonsFullCode}
        />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Supported Workflows
          </Typography>

          <BulletList items={buttonsContent.workflows} />
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          FORM PROPERTIES
      ========================================== */}

      <PropsSection
        id="form-properties"
        title="Form Properties"
        data={propsData}
      />

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          RELATED DOCUMENTATION
      ========================================== */}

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

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          NEXT STEP
      ========================================== */}

      <ContentSection
        id="next-step"
        title={nextStepContent.title}
      >
        <InfoCallout>
          {nextStepContent.description}
        </InfoCallout>
      </ContentSection>
    </Box>
  );
};

export default FormPage;

