import type { ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { useFileUploadContext } from '../context.js'
import { getStableFileKey } from '../helpers/validation.js'
import { messages } from '../messages.js'
import type { FileUploadRejectionsProps } from '../types.js'

import '../../../internal/styles/visually-hidden.css'

const codes = {
  'duplicate-file': 'duplicate',
  'file-too-large': 'tooLarge',
  'file-too-small': 'tooSmall',
  'invalid-type': 'invalidType',
  'too-many-files': 'tooMany',
} as const

export function FileUploadRejections({
  className,
  ...props
}: FileUploadRejectionsProps): ReactElement {
  const { rejections } = useFileUploadContext()
  const text = useMessages(messages)

  return (
    <div className={classNames('frontier-file-upload__rejections', className)} {...props}>
      <span className="frontier-file-upload__status frontier-visually-hidden" role="status">
        {rejections.length > 0
          ? text.rejected(
              rejections.length,
              rejections.map((rejection) => rejection.file.name).join(', '),
            )
          : ''}
      </span>
      {rejections.length > 0 && (
        <ul className="frontier-file-upload__rejection-list">
          {rejections.map((rejection, index) => (
            <li
              key={`${String(index)}-${getStableFileKey(rejection.file)}-${rejection.code}`}
              className="frontier-file-upload__rejection"
            >
              <span className="frontier-file-upload__name">{rejection.file.name}</span>
              <span className="frontier-file-upload__rejection-reason">
                {text[codes[rejection.code]]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
