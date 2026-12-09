from django.contrib import admin
from django.conf import settings
from django.http import HttpResponse
from django.urls import include, path, re_path
from django.views.static import serve
from pathlib import Path


def frontend(request):
    index = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist" / "index.html"
    return HttpResponse(index.read_text(encoding="utf-8"), content_type="text/html")


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", include("portfolio.urls")),
    path("", frontend, name="frontend"),
    re_path(
        r"^assets/(?P<path>.*)$",
        serve,
        {"document_root": settings.FRONTEND_DIST_DIR / "assets"},
    ),
    re_path(
        r"^images/(?P<path>.*)$",
        serve,
        {"document_root": settings.FRONTEND_DIST_DIR / "images"},
    ),
    re_path(r"^.*$", frontend),
]
