from rest_framework import permissions, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import MediaAsset
from .serializers import MediaAssetSerializer


class MediaUploadView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        uploaded_file = request.FILES.get("file")

        if not uploaded_file:
            return Response(
                {"detail": "A file is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        media_type = self._get_media_type(uploaded_file.content_type)

        if media_type is None:
            return Response(
                {"detail": "Unsupported media type."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        asset = MediaAsset.objects.create(
            file=uploaded_file,
            media_type=media_type,
            original_filename=uploaded_file.name,
            mime_type=uploaded_file.content_type or "",
            file_size=uploaded_file.size,
        )

        serializer = MediaAssetSerializer(asset)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )

    @staticmethod
    def _get_media_type(content_type):
        if not content_type:
            return None

        if content_type.startswith("image/"):
            return MediaAsset.MediaType.IMAGE

        if content_type.startswith("video/"):
            return MediaAsset.MediaType.VIDEO

        if content_type.startswith("audio/"):
            return MediaAsset.MediaType.AUDIO

        if content_type.startswith("application/") or content_type.startswith(
            "text/"
        ):
            return MediaAsset.MediaType.DOCUMENT

        return None