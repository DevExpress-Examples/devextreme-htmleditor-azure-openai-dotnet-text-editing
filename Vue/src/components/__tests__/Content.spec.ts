import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import HtmlEditorComponent from '../HtmlEditorComponent.vue';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(HtmlEditorComponent, { props: { text: 'count' } });
    expect(wrapper.text()).toContain('count');
  });
});
