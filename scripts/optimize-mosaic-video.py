"""Run with Blender 4.0: blender -b -noaudio --python scripts/optimize-mosaic-video.py -- input output"""
import bpy
import sys
from pathlib import Path

source_arg, output_arg = sys.argv[sys.argv.index('--') + 1:]
project_root = Path(__file__).resolve().parent.parent
source = (project_root / source_arg).resolve()
output = (project_root / output_arg).resolve()
if not source.is_file():
    raise FileNotFoundError(source)
if source == output:
    raise ValueError('Keep source and output separate until the export is verified')

scene = bpy.context.scene
editor = scene.sequence_editor_create()
video = editor.sequences.new_movie(source.stem, str(source), channel=1, frame_start=1)
element = video.elements[0]
width, height = element.orig_width, element.orig_height
if width <= 0 or height <= 0 or video.frame_duration <= 1:
    raise ValueError(f'Could not read video metadata: {source}')

scale = min(1.0, 1280 / max(width, height))
scene.render.resolution_x = max(2, round(width * scale / 2) * 2)
scene.render.resolution_y = max(2, round(height * scale / 2) * 2)
scene.render.resolution_percentage = 100
scene.render.fps = round(video.fps)
scene.frame_start = 1
scene.frame_end = video.frame_duration
scene.render.use_sequencer = True

try:
    editor.sequences.new_sound('Audio', str(source), channel=2, frame_start=1)
    audio = True
except RuntimeError:
    audio = False

scene.render.image_settings.file_format = 'FFMPEG'
scene.render.ffmpeg.format = 'MPEG4'
scene.render.ffmpeg.codec = 'H264'
scene.render.ffmpeg.constant_rate_factor = 'MEDIUM'
scene.render.ffmpeg.ffmpeg_preset = 'GOOD'
scene.render.ffmpeg.audio_codec = 'AAC' if audio else 'NONE'
scene.render.ffmpeg.audio_bitrate = 128
scene.render.filepath = str(output)

print('EXPORT', source.name, f'{width}x{height}', video.fps, video.frame_duration,
      '->', f'{scene.render.resolution_x}x{scene.render.resolution_y}', 'audio', audio,
      'to', output, flush=True)
bpy.ops.render.render(animation=True)
