import { useMutation } from '@apollo/client/react';
import { t } from '@lingui/core/macro';
import { isDefined } from 'twenty-shared/utils';
import { useDirectFileUpload } from '@/file/hooks/useDirectFileUpload';
import {
  CompleteWorkspaceLogoUploadDocument,
  FileFolder,
  type FileWithSignedUrl,
} from '~/generated-metadata/graphql';

export const useUploadWorkspaceLogo = () => {
  const { createFileUploadAndPutFile } = useDirectFileUpload();
  const [completeWorkspaceLogoUpload] = useMutation(
    CompleteWorkspaceLogoUploadDocument,
  );

  const uploadWorkspaceLogo = async (
    file: File,
  ): Promise<FileWithSignedUrl> => {
    const { fileId } = await createFileUploadAndPutFile(file, {
      fileFolder: FileFolder.CorePicture,
    });

    const completeResult = await completeWorkspaceLogoUpload({
      variables: { fileId },
    });

    const uploadedLogo = completeResult?.data?.completeWorkspaceLogoUpload;

    if (!isDefined(uploadedLogo)) {
      throw new Error(t`Failed to finalize logo upload`);
    }

    return uploadedLogo;
  };

  return { uploadWorkspaceLogo };
};
