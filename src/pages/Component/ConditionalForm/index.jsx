import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { ConditionalForm } from 'skemvora';

import {
  PageHeader,
  ContentSection,
  ContentBlock,
  BulletList,
  InfoCallout,
  ChipGroup,
  PropsSection,
  PropertyExample,
  FeatureCard
} from '../../../components/Customs';

import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

import {
  overviewContent,
  whyUseContent,
  importContent,
  basicExampleContent,
  conditionsContent,
  conditionStructureContent,
  operatorsContent,
  andLogicContent,
  orLogicContent,
  checkboxContent,
  multipleCheckboxContent,
  gridContent,
  validationContent,
  initialValuesContent,
  combineFeaturesContent,
  bestPracticesContent,
  relatedDocs,
  nextStepContent
} from './content';

import {
  basicConditionalFormData,
  checkboxConditionalFormData,
  andLogicFormData,
  orLogicFormData,
  gridConditionalFormData,
  validationConditionalFormData,
  initialValuesConditionalFormData
} from './example';

import {
  importSnippet,
  importFullCode,
  basicExampleSnippet,
  basicExampleFullCode,
  conditionStructureSnippet,
  conditionStructureFullCode,
  singleRuleSnippet,
  singleRuleFullCode,
  andLogicSnippet,
  andLogicFullCode,
  orLogicSnippet,
  orLogicFullCode,
  checkboxGroupFieldSnippet,
  checkboxGroupFieldFullCode,
  checkboxConditionSnippet,
  checkboxConditionFullCode,
  multipleCheckboxSnippet,
  multipleCheckboxFullCode,
  gridLayoutSnippet,
  gridLayoutFullCode,
  validationSnippet,
  validationFullCode,
  initialValueSnippet,
  initialValueFullCode
} from './codeExample';

import {
  propsData,
  conditionPropertiesData,
  operatorsData
} from './props';

const ConditionalFormComponent = () => {
  return (
    <Box
      sx={{
        maxWidth: 1000,
        mx: 'auto',
        pb: 8
      }}
    >
      <PageHeader
        title={overviewContent.title}
        description={overviewContent.description}
        details={overviewContent.details}
      />

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          WHY USE CONDITIONAL FORM
      ========================================== */}

      <ContentSection
        id="why-use-conditional-form"
        title={whyUseContent.title}
      >
        <ContentBlock>
          {whyUseContent.description}
        </ContentBlock>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
        >
          {whyUseContent.scenarios.map((item) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </Box>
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
          BASIC EXAMPLE
      ========================================== */}

      <ContentSection
        id="basic-example"
        title={basicExampleContent.title}
      >
        <ContentBlock>
          {basicExampleContent.description}
        </ContentBlock>

        <LivePreview>
          <Box
            sx={{
              width: '100%',
              maxWidth: 450
            }}
          >
            <ConditionalForm data={basicConditionalFormData} />
          </Box>
        </LivePreview>

        <CodeBlock
          language="jsx"
          snippet={basicExampleSnippet}
          fullCode={basicExampleFullCode}
        />

        <InfoCallout>
          {basicExampleContent.result}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          UNDERSTANDING CONDITIONS
      ========================================== */}

      <ContentSection
        id="understanding-conditions"
        title={conditionsContent.title}
      >
        <ContentBlock>
          {conditionsContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={conditionStructureSnippet}
          fullCode={conditionStructureFullCode}
        />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mt: 3,
            mb: 2
          }}
        >
          Condition Parts
        </Typography>

        <BulletList
          items={[
            'logic — How the rules are combined.',
            'rules — The individual comparisons that are evaluated.'
          ]}
        />

        <Box sx={{ mt: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Example Rule
          </Typography>

          <CodeBlock
            language="jsx"
            snippet={singleRuleSnippet}
            fullCode={singleRuleFullCode}
          />
        </Box>

        <InfoCallout>
          {conditionsContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          SUPPORTED OPERATORS
      ========================================== */}

      <ContentSection
        id="supported-operators"
        title={operatorsContent.title}
      >
        <ContentBlock>
          {operatorsContent.description}
        </ContentBlock>

        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
            fontFamily: 'inherit'
          }}
        >
          <thead>
            <tr>
              <Typography
                component="th"
                sx={{
                  textAlign: 'left',
                  p: 2,
                  borderBottom: 2,
                  borderColor: 'divider',
                  fontWeight: 700
                }}
              >
                Operator
              </Typography>
              <Typography
                component="th"
                sx={{
                  textAlign: 'left',
                  p: 2,
                  borderBottom: 2,
                  borderColor: 'divider',
                  fontWeight: 700
                }}
              >
                Description
              </Typography>
            </tr>
          </thead>
          <tbody>
            {operatorsData.map((row) => (
              <tr key={row.operator}>
                <Typography
                  component="td"
                  sx={{
                    p: 2,
                    borderBottom: 1,
                    borderColor: 'divider',
                    fontFamily: 'monospace',
                    color: 'primary.main',
                    fontWeight: 600,
                    width: '35%'
                  }}
                >
                  {row.operator}
                </Typography>
                <Typography
                  component="td"
                  sx={{
                    p: 2,
                    borderBottom: 1,
                    borderColor: 'divider'
                  }}
                >
                  {row.description}
                </Typography>
              </tr>
            ))}
          </tbody>
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          AND LOGIC
      ========================================== */}

      <ContentSection
        id="and-logic"
        title={andLogicContent.title}
      >
        <ContentBlock>
          {andLogicContent.description}
        </ContentBlock>

        <PropertyExample
          title="AND Logic Preview"
          description="The Company Name field appears only when both conditions are satisfied."
          previewData={andLogicFormData}
          snippet={andLogicSnippet}
          fullCode={andLogicFullCode}
          previewWidth="450px"
        />

        <InfoCallout>
          {andLogicContent.result}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          OR LOGIC
      ========================================== */}

      <ContentSection
        id="or-logic"
        title={orLogicContent.title}
      >
        <ContentBlock>
          {orLogicContent.description}
        </ContentBlock>

        <PropertyExample
          title="OR Logic Preview"
          description="The occupation details field appears when either condition is satisfied."
          previewData={orLogicFormData}
          snippet={orLogicSnippet}
          fullCode={orLogicFullCode}
          previewWidth="450px"
        />

        <InfoCallout>
          {orLogicContent.result}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          CHECKBOX GROUP CONDITIONS
      ========================================== */}

      <ContentSection
        id="checkbox-group-conditions"
        title={checkboxContent.title}
      >
        <ContentBlock>
          {checkboxContent.description}
        </ContentBlock>

        <LivePreview>
          <Box
            sx={{
              width: '100%',
              maxWidth: 450
            }}
          >
            <ConditionalForm data={checkboxConditionalFormData} />
          </Box>
        </LivePreview>

        <Box sx={{ mt: 2 }}>
          <CodeBlock
            language="jsx"
            snippet={checkboxGroupFieldSnippet}
            fullCode={checkboxGroupFieldFullCode}
          />
        </Box>

        <Box sx={{ mt: 2 }}>
          <CodeBlock
            language="jsx"
            snippet={checkboxConditionSnippet}
            fullCode={checkboxConditionFullCode}
          />
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          MULTIPLE CHECKBOX CONDITIONS
      ========================================== */}

      <ContentSection
        id="multiple-checkbox-conditions"
        title={multipleCheckboxContent.title}
      >
        <ContentBlock>
          {multipleCheckboxContent.description}
        </ContentBlock>

        <CodeBlock
          language="jsx"
          snippet={multipleCheckboxSnippet}
          fullCode={multipleCheckboxFullCode}
        />

        <InfoCallout>
          {multipleCheckboxContent.conclusion}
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
          title="Responsive Conditional Layout"
          description="Conditional fields can participate in responsive grid layouts alongside other fields."
          previewData={gridConditionalFormData}
          snippet={gridLayoutSnippet}
          fullCode={gridLayoutFullCode}
          previewWidth="100%"
        />

        <InfoCallout>
          {gridContent.conclusion}
        </InfoCallout>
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
          title="Conditional Required Field"
          description="The Company Name field is required only when it becomes visible."
          previewData={validationConditionalFormData}
          snippet={validationSnippet}
          fullCode={validationFullCode}
          previewWidth="450px"
        />

        <InfoCallout>
          {validationContent.conclusion}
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
          title="Pre-filling Conditional Fields"
          description="Pass initialValues that already satisfy the condition to reveal the field on load."
          previewData={initialValuesConditionalFormData}
          snippet={initialValueSnippet}
          fullCode={initialValueFullCode}
          previewWidth="450px"
          note="Populate the radio with Yes in initialValues to make the Company Name field visible on load. The default preview above shows the field hidden until the user selects Yes."
        />

        <InfoCallout>
          {initialValuesContent.conclusion}
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          COMBINING FEATURES
      ========================================== */}

      <ContentSection
        id="combining-features"
        title={combineFeaturesContent.title}
      >
        <ContentBlock>
          {combineFeaturesContent.description}
        </ContentBlock>

        <ChipGroup items={combineFeaturesContent.features} />

        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2
            }}
          >
            Why Combine Features?
          </Typography>

          <BulletList
            items={[
              'Show validation only when fields are visible',
              'Build responsive conditional layouts',
              'Create dynamic multi-step workflows',
              'Display conditional fields using preloaded values',
              'Create advanced repeating conditional sections'
            ]}
          />
        </Box>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          CONDITION STRUCTURE
      ========================================== */}

      <ContentSection
        id="condition-structure"
        title={conditionStructureContent.title}
      >
        <ContentBlock>
          {conditionStructureContent.description}
        </ContentBlock>

        <PropsSection
          title="Condition Properties"
          data={conditionPropertiesData}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          CONDITIONAL FORM PROPERTIES
      ========================================== */}

      <PropsSection
        id="conditional-form-properties"
        title="ConditionalForm Properties"
        data={propsData}
      />

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
          BEST PRACTICES
      ========================================== */}

      <ContentSection
        id="best-practices"
        title={bestPracticesContent.title}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
        >
          {bestPracticesContent.practices.map((practice) => (
            <FeatureCard
              key={practice.title}
              title={practice.title}
              description={practice.description}
            />
          ))}
        </Box>
      </ContentSection>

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

export default ConditionalFormComponent;

