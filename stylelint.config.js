/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
  plugins: ['stylelint-scss', 'stylelint-order'],
  ignoreFiles: ['**/node_modules/**', '**/dist/**', '**/coverage/**'],
  rules: {
    'selector-class-pattern': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'declaration-empty-line-before': ['never'],
    'rule-empty-line-before': [
      'always',
      {
        except: ['first-nested', 'after-single-line-comment'],
      },
    ],
    'order/properties-order': [
      {
        groupName: 'Позиционирование',
        properties: ['position', 'top', 'right', 'bottom', 'left', 'z-index'],
      },
      {
        groupName: 'Размеры и отступы',
        properties: ['width', 'min-width', 'max-width', 'height', 'min-height', 'max-height', 'margin', 'padding'],
      },
      {
        groupName: 'Флексбокс',
        properties: ['display', 'flex', 'flex-direction', 'justify-content', 'align-items'],
      },
      {
        groupName: 'Цвета и фон',
        properties: ['color', 'background', 'background-color', 'background-image'],
      },
      {
        groupName: 'Границы',
        properties: ['border', 'border-radius'],
      },
      {
        groupName: 'Анимации и трансформации',
        properties: ['transition', 'transform', 'opacity'],
      },
    ],
    'order/properties-alphabetical-order': null,
    'order/order': ['custom-properties', 'declarations', 'rules', 'at-rules'],
  },
};

export default config;
