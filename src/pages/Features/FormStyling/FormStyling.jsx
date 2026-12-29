import { Box, Divider, Typography } from '@mui/material';

import { Form, ConditionalForm } from 'skemvora';

import {
  PageHeader,
  ContentSection,
  ContentBlock,
  InfoCallout,
  PropsTable,
  BulletList,
  ChipGroup
} from '../../../components/Customs';

import LivePreview from '../../../components/LivePreview/LivePreview';
import CodeBlock from '../../../components/CodeBlock/CodeBlock';

import {
  formStylingBasicData,
  formStylingFullData,
  globalStylingData,
  fieldLevelStylingData,
  labelStylingData,
  priorityStylingData,
  formWidthData,
  formAlignmentData,
  loginButtons,
  sizeData,
  fieldGapData,
  labelPositionData,
  labelWidthData,
  labelAlignData,
  labelVariantData,
  fieldVariantData,
  perFieldLayoutData,
  gridStylingData,
  conditionalStylingData,
  mockFields,
  sectionFields,
  contactFields,
  enterpriseFields
} from './formStylingData';

import {
  basicStylingSnippet,
  globalStylingSnippet,
  fieldLevelSnippet,
  labelStylingSnippet,
  prioritySnippet,
  formWidthSnippet,
  formAlignmentSnippet,
  sizeSnippet,
  fieldGapSnippet,
  gridGapSnippet,
  labelPositionSnippet,
  labelWidthSnippet,
  labelAlignSnippet,
  labelVariantSnippet,
  fieldVariantSnippet,
  perFieldLayoutSnippet,
  labelAndGridSnippet,
  conditionalFormSnippet,
  fullExampleSnippet,
  showcaseStandardSnippet,
  showcaseHorizontalSnippet,
  showcaseFloatingSnippet,
  showcaseFilledSnippet,
  showcaseStandardInputSnippet,
  showcaseOutlinedSnippet,
  showcaseResponsiveSnippet,
  showcaseSectionedSnippet,
  showcaseLoginSnippet,
  showcaseContactSnippet,
  showcaseEnterpriseSnippet
} from './snippetCode';

import {
  basicStylingFullCode,
  globalStylingFullCode,
  fieldLevelStylingFullCode,
  labelStylingFullCode,
  priorityStylingFullCode,
  formWidthFullCode,
  formAlignmentFullCode,
  sizeFullCode,
  fieldGapFullCode,
  labelPositionFullCode,
  labelWidthFullCode,
  labelAlignFullCode,
  labelVariantFullCode,
  fieldVariantFullCode,
  perFieldLayoutFullCode,
  gridStylingFullCode,
  conditionalFormFullCode,
  fullExampleFullCode,
  showcaseFullCode,
  supportedPropertiesData
} from './fullCode';

/* ==========================================
   PREVIEW HELPER
   Renders one or many live previews followed
   by the matching snippet / full code.
========================================== */

const StylingExample = ({
  title,
  description,
  previews,
  note,
  snippet,
  fullCode,
  language = 'jsx',
  component: FormComponent = Form
}) => {
  const isRow = previews.length > 1;

  return (
    <Box sx={{ mb: 6 }}>
      {title && (
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
          {title}
        </Typography>
      )}

      {description && <ContentBlock>{description}</ContentBlock>}

      <LivePreview>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: isRow
              ? { xs: '1fr', md: `repeat(${previews.length}, minmax(0, 1fr))` }
              : '1fr',
            gap: 2,
            alignItems: 'start'
          }}
        >
          {previews.map((preview, index) => (
            <Box
              key={preview.caption || index}
              sx={{
                width: '100%',
                maxWidth: preview.maxWidth || '100%',
                justifySelf: preview.maxWidth ? 'start' : 'stretch',
                ...preview.wrapperSx
              }}
            >
              {preview.caption && (
                <Typography
                  variant="overline"
                  sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 1 }}
                >
                  {preview.caption}
                </Typography>
              )}

              <FormComponent
                data={preview.data}
                formStyles={preview.formStyles}
                buttons={preview.buttons}
              />
            </Box>
          ))}
        </Box>
      </LivePreview>

      <Box sx={{ mt: 2 }}>
        <CodeBlock language={language} snippet={snippet} fullCode={fullCode} />
      </Box>

      {note && <InfoCallout>{note}</InfoCallout>}
    </Box>
  );
};

const FormStylingPage = () => {
  return (
    <Box sx={{ pb: 8, maxWidth: '1000px', mx: 'auto' }}>
      <PageHeader
        title="Form Styling"
        description="Form Library provides multiple ways to customize the appearance of forms without modifying internal components."
        details="Developers can control form layout, label layout, input appearance, individual field styling and label styling—so forms match different designs, brands, and application themes."
      />

      <InfoCallout sx={{ mb: 5 }}>
        Form Library supports flexible styling at multiple levels: global form styles, field styles, and label-only styles.
      </InfoCallout>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                STYLING APPROACH
      ========================================== */}
      <ContentSection id="styling-approach" title="Styling Approach">
        <ContentBlock>
          Form Library supports three levels of styling:
        </ContentBlock>

        <BulletList
          items={[
            'Global Form Styling (applied to all fields)',
            'Field Styling (applied to a specific field)',
            'Label Styling (applied only to field labels)'
          ]}
        />

        <ContentBlock>
          On top of these three levels, <strong>formStyles</strong> also accepts layout properties that control how the
          whole form is laid out — its width, alignment and size — plus properties that control where the label sits and
          how the input looks.
        </ContentBlock>

        <ContentBlock>
          <strong>Priority:</strong> Field-level styles override global styles.
        </ContentBlock>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                BASIC EXAMPLE
      ========================================== */}
      <ContentSection id="basic-example" title="Basic Example">
        <ContentBlock>
          A single <strong>formStyles</strong> object controls label colour, input look and spacing for the whole form.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: formStylingBasicData,
              maxWidth: 520,
              formStyles: {
                label: { color: 'blue' },
                input: { borderRadius: '10px' },
                fieldGap: '20px'
              }
            }
          ]}
          snippet={basicStylingSnippet}
          fullCode={basicStylingFullCode}
        />

        <InfoCallout>
          All fields inherit these styles.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                GLOBAL FORM STYLING
      ========================================== */}
      <ContentSection id="global-form-styling" title="Global Form Styling">
        <ContentBlock>
          <strong>formStyles</strong> allows you to customize common styles across the entire form. Global styles apply
          automatically to every field.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: globalStylingData,
              maxWidth: 520,
              formStyles: {
                label: { color: '#333', fontWeight: '600' },
                input: { borderColor: '#1976d2' },
                fieldGap: '20px'
              }
            }
          ]}
          snippet={globalStylingSnippet}
          fullCode={globalStylingFullCode}
        />

        <InfoCallout>
          Use <strong>input</strong> for input level styles and <strong>fieldWrapper</strong> for the wrapper around the
          label and the input. <strong>fieldGap</strong> controls the spacing between fields.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                FIELD LEVEL STYLING
      ========================================== */}
      <ContentSection id="field-level-styling" title="Field Level Styling">
        <ContentBlock>
          Individual fields can override global styles using the <strong>style</strong> property. Only the field that
          declares it receives these custom styles.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: fieldLevelStylingData,
              maxWidth: 520
            }
          ]}
          snippet={fieldLevelSnippet}
          fullCode={fieldLevelStylingFullCode}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                LABEL STYLING
      ========================================== */}
      <ContentSection id="label-styling" title="Label Styling">
        <ContentBlock>
          Labels can be styled independently using <strong>labelStyle</strong>. This affects only the label, not the input
          field.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: labelStylingData,
              maxWidth: 520
            }
          ]}
          snippet={labelStylingSnippet}
          fullCode={labelStylingFullCode}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                STYLING PRIORITY
      ========================================== */}
      <ContentSection id="styling-priority" title="Styling Priority">
        <ContentBlock>
          Hierarchy:
          <br /> Global Styles ↓ Field Styles ↓ Component Default Styles
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: priorityStylingData,
              maxWidth: 520,
              formStyles: {
                input: { borderColor: 'blue' }
              }
            }
          ]}
          snippet={prioritySnippet}
          fullCode={priorityStylingFullCode}
        />

        <InfoCallout>
          In the preview above the global border colour is blue, but the Email field sets its own border colour to green —
          the final result is <strong>green</strong>.
        </InfoCallout>
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                FORM LAYOUT PROPERTIES
      ========================================== */}
      <ContentSection id="form-layout-properties" title="Form Layout Properties">
        <ContentBlock>
          Layout properties are passed inside <strong>formStyles</strong> and control the size, position and scale of the
          entire form.
        </ContentBlock>

        <StylingExample
          title="formWidth"
          description="Controls the width of the form. Any valid CSS width value can be used, including percentages for responsive forms."
          previews={[
            {
              caption: 'formWidth: 400px',
              data: formWidthData,
              formStyles: { formWidth: '400px' }
            }
          ]}
          snippet={formWidthSnippet}
          fullCode={formWidthFullCode}
          note="Accepts any CSS width: 400px, 50%, 100%. The form always keeps width: 100% and uses the value as max-width, so it stays fluid below the given width."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="formAlignment"
          description="Controls how the form is aligned inside its parent container."
          previews={[
            {
              caption: 'formAlignment: center',
              data: formAlignmentData,
              buttons: loginButtons,
              wrapperSx: {
                backgroundColor: '#f9fafb',
                p: 4,
                borderRadius: '8px'
              },
              formStyles: {
                formAlignment: 'center',
                formWidth: '350px'
              }
            }
          ]}
          snippet={formAlignmentSnippet}
          fullCode={formAlignmentFullCode}
          note="Supported values: left, center, right, stretch. Combine it with formWidth to get a centered card style form."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="size"
          description="Applies a single size scale to labels, inputs and the submit button across the whole form."
          previews={[
            {
              caption: 'size: small',
              data: sizeData,
              formStyles: { size: 'small' }
            },
            {
              caption: 'size: medium (default)',
              data: sizeData,
              formStyles: { size: 'medium' }
            },
            {
              caption: 'size: large',
              data: sizeData,
              formStyles: { size: 'large' }
            }
          ]}
          snippet={sizeSnippet}
          fullCode={sizeFullCode}
          note="Supported values: small, medium (default), large. A field level size overrides the global size."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="fieldGap"
          description="Controls the spacing between fields inside the form."
          previews={[
            {
              caption: 'fieldGap: 30px',
              data: fieldGapData,
              maxWidth: 460,
              formStyles: { fieldGap: '30px' }
            }
          ]}
          snippet={fieldGapSnippet}
          fullCode={fieldGapFullCode}
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="grid"
          description="Controls row and column spacing when fields use the grid layout."
          previews={[
            {
              caption: 'grid: rowGap / columnGap',
              data: gridStylingData,
              formStyles: {
                grid: { rowGap: '20px', columnGap: '16px' },
                label: { fontWeight: 600 }
              }
            }
          ]}
          snippet={gridGapSnippet}
          fullCode={gridStylingFullCode}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                LABEL LAYOUT PROPERTIES
      ========================================== */}
      <ContentSection id="label-layout-properties" title="Label Layout Properties">
        <ContentBlock>
          Label layout properties are passed inside <strong>formStyles</strong> and control where the label is rendered
          and how it behaves.
        </ContentBlock>

<Form
data={labelPositionData}
formStyles={{ labelPosition: 'left', labelWidth: '120px', formWidth: '500px' }}
/>
        <StylingExample
          title="labelPosition"
          description="Decides where the label is rendered relative to the input."
          previews={[
            {
              caption: 'labelPosition: left',
              data: labelPositionData,
              maxWidth: 560,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '150px',
                formWidth: '100%'
              }
            }
          ]}
          snippet={labelPositionSnippet}
          fullCode={labelPositionFullCode}
          note="Supported values: top (default), left, right, hidden. left and right automatically stack the label above the input on screens narrower than 768px."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="labelWidth"
          description="Fixes the width of the label column so inputs stay aligned across rows."
          previews={[
            {
              caption: 'labelWidth: 200px',
              data: labelWidthData,
              maxWidth: 620,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '200px',
                formWidth: '100%'
              }
            }
          ]}
          snippet={labelWidthSnippet}
          fullCode={labelWidthFullCode}
          note="labelWidth is applied only when labelPosition is left or right."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="labelAlign"
          description="Controls the text alignment inside the label column."
          previews={[
            {
              caption: 'labelAlign: right',
              data: labelAlignData,
              maxWidth: 620,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '150px',
                labelAlign: 'right',
                size: 'small',
                fieldVariant: 'standard'
              }
            }
          ]}
          snippet={labelAlignSnippet}
          fullCode={labelAlignFullCode}
          note="Supported values: left (default), center, right. Right aligned labels are a common pattern for dense data entry screens."
        />

        <Divider sx={{ my: 2 }} />

        <StylingExample
          title="labelVariant"
          description="Controls the label behaviour. The floating variant moves the label inside the input and floats it above the border when the field is focused or filled."
          previews={[
            {
              caption: 'labelVariant: standard',
              data: labelVariantData,
              formStyles: { labelVariant: 'standard' }
            },
            {
              caption: 'labelVariant: floating',
              data: labelVariantData,
              formStyles: {
                labelVariant: 'floating',
                fieldVariant: 'outlined'
              }
            }
          ]}
          snippet={labelVariantSnippet}
          fullCode={labelVariantFullCode}
          note="Supported values: standard (default), floating. Type into a field or focus it to see the floating label in action."
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                FIELD VARIANT
      ========================================== */}
      <ContentSection id="field-variant" title="Field Variant">
        <ContentBlock>
          <strong>fieldVariant</strong> controls the appearance of the input itself.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              caption: 'outlined (default)',
              data: fieldVariantData,
              formStyles: { fieldVariant: 'outlined' }
            },
            {
              caption: 'filled',
              data: fieldVariantData,
              formStyles: {
                fieldVariant: 'filled',
                labelVariant: 'floating'
              }
            },
            {
              caption: 'standard',
              data: fieldVariantData,
              formStyles: {
                fieldVariant: 'standard',
                labelVariant: 'floating'
              }
            }
          ]}
          snippet={fieldVariantSnippet}
          fullCode={fieldVariantFullCode}
          note="Supported values: outlined (default), filled, standard. Pair fieldVariant with labelVariant: floating to get the Material look."
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                PER FIELD OVERRIDES
      ========================================== */}
      <ContentSection id="per-field-overrides" title="Per Field Overrides">
        <ContentBlock>
          Every layout property can also be declared on a single field inside <strong>data</strong>. The field level value
          always wins over the global value.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: perFieldLayoutData,
              maxWidth: 520,
              formStyles: {
                labelPosition: 'top',
                fieldVariant: 'outlined',
                formWidth: '100%'
              }
            }
          ]}
          snippet={perFieldLayoutSnippet}
          fullCode={perFieldLayoutFullCode}
          note="Field level properties: labelPosition, labelWidth, labelAlign, labelVariant, fieldVariant, labelGap, width, minWidth, maxWidth."
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                STYLING WITH GRID LAYOUT
      ========================================== */}
      <ContentSection id="styling-with-grid" title="Styling With Grid Layout">
        <ContentBlock>
          Styling works together with Grid Layout — grid controls placement, style controls appearance.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: gridStylingData,
              formStyles: {
                label: { fontWeight: 600 },
                grid: { rowGap: '16px', columnGap: '16px' }
              }
            }
          ]}
          snippet={labelAndGridSnippet}
          fullCode={gridStylingFullCode}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                STYLING WITH CONDITIONALFORM
      ========================================== */}
      <ContentSection id="styling-with-conditional-form" title="Styling With ConditionalForm">
        <ContentBlock>
          ConditionalForm supports the same styling system because fields are still controlled through configuration. A
          field keeps its styling after it becomes visible.
        </ContentBlock>

        <StylingExample
          component={ConditionalForm}
          previews={[
            {
              data: conditionalStylingData,
              maxWidth: 520,
              formStyles: {
                label: { color: '#4f46e5' },
                fieldGap: '20px'
              }
            }
          ]}
          snippet={conditionalFormSnippet}
          fullCode={conditionalFormFullCode}
          note="Select Yes to render the Company Name field — it appears with the same styles as every other field."
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                FULL EXAMPLE
      ========================================== */}
      <ContentSection id="full-example" title="Full Example">
        <ContentBlock>
          Scenario: Registration form combining layout, label and field level styling.
        </ContentBlock>

        <StylingExample
          previews={[
            {
              data: formStylingFullData,
              maxWidth: 450,
              formStyles: {
                formWidth: '450px',
                formAlignment: 'center',
                label: { color: '#1976d2' },
                labelVariant: 'floating',
                fieldVariant: 'outlined',
                fieldGap: '20px'
              }
            }
          ]}
          snippet={fullExampleSnippet}
          fullCode={fullExampleFullCode}
        />

        <BulletList
          items={[
            'Global label styling and floating label variant',
            'Centered form with a fixed width',
            'Outlined input variant',
            'Email field overrides the input border colour'
          ]}
        />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                LAYOUT SHOWCASE
      ========================================== */}
      <ContentSection id="layout-showcase" title="Layout Showcase">
        <ContentBlock>
          The layout properties can be combined freely. Below are ready to use combinations for common product screens.
        </ContentBlock>

        <StylingExample
          title="1. Standard Vertical Form"
          previews={[
            {
              data: mockFields,
              formStyles: { formWidth: '400px' }
            }
          ]}
          snippet={showcaseStandardSnippet}
        />

        <StylingExample
          title="2. Horizontal Label Form"
          previews={[
            {
              data: mockFields,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '120px',
                formWidth: '500px'
              }
            }
          ]}
          snippet={showcaseHorizontalSnippet}
        />

        <StylingExample
          title="3. Floating Label Form"
          previews={[
            {
              data: mockFields,
              formStyles: {
                labelVariant: 'floating',
                formWidth: '400px',
                fieldVariant: 'outlined',
                size: 'large'
              }
            }
          ]}
          snippet={showcaseFloatingSnippet}
        />

        <StylingExample
          title="4. Filled Input Variant"
          previews={[
            {
              data: mockFields,
              formStyles: {
                fieldVariant: 'filled',
                formWidth: '400px',
                labelVariant: 'floating'
              }
            }
          ]}
          snippet={showcaseFilledSnippet}
        />

        <StylingExample
          title="5. Standard Input Variant"
          previews={[
            {
              data: mockFields,
              formStyles: {
                fieldVariant: 'standard',
                formWidth: '400px',
                labelVariant: 'floating'
              }
            }
          ]}
          snippet={showcaseStandardInputSnippet}
        />

        <StylingExample
          title="6. Outlined Input Variant"
          previews={[
            {
              data: mockFields,
              formStyles: {
                fieldVariant: 'outlined',
                formWidth: '400px'
              }
            }
          ]}
          snippet={showcaseOutlinedSnippet}
        />

        <StylingExample
          title="7. Responsive Form"
          description="Resize the browser window below 768px to see the label position change automatically."
          previews={[
            {
              data: mockFields,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '120px',
                formWidth: '100%'
              }
            }
          ]}
          snippet={showcaseResponsiveSnippet}
        />

        <StylingExample
          title="8. Sectioned Form using Content Fields"
          previews={[
            {
              data: sectionFields,
              formStyles: { formWidth: '500px' }
            }
          ]}
          snippet={showcaseSectionedSnippet}
        />

        <StylingExample
          title="9. Centered Login Form"
          previews={[
            {
              data: formAlignmentData,
              buttons: loginButtons,
              wrapperSx: {
                backgroundColor: '#f9fafb',
                p: 4,
                borderRadius: '8px'
              },
              formStyles: {
                formAlignment: 'center',
                formWidth: '350px',
                size: 'large'
              }
            }
          ]}
          snippet={showcaseLoginSnippet}
        />

        <StylingExample
          title="10. Contact Us Form"
          previews={[
            {
              data: contactFields,
              formStyles: {
                formWidth: '100%',
                fieldVariant: 'filled',
                labelVariant: 'floating'
              }
            }
          ]}
          snippet={showcaseContactSnippet}
        />

        <StylingExample
          title="11. Enterprise Data-Entry Form"
          previews={[
            {
              data: enterpriseFields,
              formStyles: {
                labelPosition: 'left',
                labelWidth: '150px',
                labelAlign: 'right',
                formWidth: '600px',
                size: 'small',
                fieldVariant: 'standard'
              }
            }
          ]}
          snippet={showcaseEnterpriseSnippet}
        />

        <CodeBlock language="jsx" snippet={showcaseFullCode} fullCode={undefined} />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                SUPPORTED PROPERTIES
      ========================================== */}
      <ContentSection id="supported-properties" title="Supported Properties">
        <PropsTable data={supportedPropertiesData} />
      </ContentSection>

      <Divider sx={{ my: 2 }} />

      {/* ==========================================
                RELATED DOCUMENTATION
      ========================================== */}
      <ContentSection id="related-documentation" title="Related Documentation">
        <Box sx={{ mb: 3 }}>
          <ContentBlock>
            <strong>Components</strong>
          </ContentBlock>
          <ChipGroup title="Components" items={['Form', 'ConditionalForm']} />
        </Box>

        <ChipGroup title="Features" items={['Grid Layout', 'Initial Values', 'Disabled Fields', 'Validation', 'Repeatable Group']} />

        <ChipGroup title="Fields" items={['Text Field', 'Email Field', 'Select Field', 'Text Area Field']} />
      </ContentSection>
    </Box>
  );
};

export default FormStylingPage;