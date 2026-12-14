import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

import {orderByOrder, orderField} from './fields'

export default defineType({
  name: 'statement',
  title: 'Statement',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      description: 'The year the statement was published. Shown after the title, so leave it out of the title.',
      validation: (rule) => rule.integer().min(1).max(9999),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      description: 'Where the statement is published.',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
    }),
    orderField,
  ],
  orderings: [orderByOrder],
  preview: {
    select: {title: 'title', year: 'year', link: 'link'},
    prepare: ({title, year, link}) => ({
      title: year ? `${title} (${year})` : title,
      subtitle: link,
    }),
  },
})
