import asyncio
import edge_tts

async def list_v():
    voices = await edge_tts.list_voices()
    for v in voices:
        if 'IN' in v['Locale'] or 'Hindi' in v['Locale']:
            print(f"{v['ShortName']} ({v['Gender']}) - {v['Locale']}")

if __name__ == '__main__':
    asyncio.run(list_v())
