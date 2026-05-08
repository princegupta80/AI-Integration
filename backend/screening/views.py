from django.http import StreamingHttpResponse
import time
import json

def stream_ai(request):

    def generate():
        yield f"data: {json.dumps({'step': 'Analyzing resume...'})}\n\n"
        time.sleep(1)

        yield f"data: {json.dumps({'score': 8})}\n\n"
        time.sleep(1)

        yield f"data: {json.dumps({'reason': 'Strong backend skills'})}\n\n"
        time.sleep(1)

        yield f"data: {json.dumps({'reason': 'Good project experience'})}\n\n"
        time.sleep(1)

        yield f"data: {json.dumps({'done': True})}\n\n"

    return StreamingHttpResponse(
        generate(),
        content_type="text/event-stream"
    )