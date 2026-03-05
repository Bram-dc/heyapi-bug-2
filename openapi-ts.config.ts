import { defaultPlugins, type UserConfig } from '@hey-api/openapi-ts'

export default {
	input: './openapi.json',
	output: {
		indexFile: true,
		path: './generated/openapi-ts',
	},
	plugins: [
		...defaultPlugins,
		{
			name: '@hey-api/typescript',
			exportFromIndex: true,
		},
		{
			name: '@hey-api/client-fetch',
			exportFromIndex: true,
			throwOnError: true,
		},
		{
			name: '@hey-api/transformers',
			dates: true,
		},
		{
			name: '@hey-api/sdk',
			transformer: true,
		},
	],
} satisfies UserConfig
