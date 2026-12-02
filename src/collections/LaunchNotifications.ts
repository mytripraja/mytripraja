import type { Access, CollectionConfig } from 'payload'

const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const LaunchNotifications: CollectionConfig = {
  slug: 'launch-notifications',
  access: {
    create: () => true,
    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'firstName', 'status', 'createdAt'],
    group: 'Launch',
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value],
      },
    },
    {
      name: 'firstName',
      type: 'text',
      maxLength: 80,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'subscribed',
      options: [
        { label: 'Subscribed', value: 'subscribed' },
        { label: 'Notified', value: 'notified' },
        { label: 'Unsubscribed', value: 'unsubscribed' },
      ],
      access: {
        create: ({ req }) => req.user?.collection === 'admins',
        update: ({ req }) => req.user?.collection === 'admins',
      },
      admin: { position: 'sidebar' },
    },
  ],
  timestamps: true,
  versions: false,
}
