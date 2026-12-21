"""Run from 10_platform with python3 tests/curriculum_manifest.py."""
import copy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from tools.validate_curriculum import validate


class CurriculumManifest(unittest.TestCase):
    def setUp(self):
        activity = {
            'id':'a1-intro', 'version':1, 'level':'A1', 'week':1, 'skill':'speaking',
            'objective':'Give name and place of origin', 'minutes':20, 'required':True,
            'prerequisites':[], 'grading':'trainer', 'pass_threshold':80,
            'provenance':{'source':'Synthetic fixture','rights_status':'draft','reviewer':'Test fixture'},
            'remediation':'Repeat with a different city and record again.'
        }
        self.data = {'level':'A1','activities':[activity]}

    def test_valid_draft(self):
        self.assertEqual(validate(self.data),[])

    def test_cross_level_and_required_score(self):
        self.data['activities'][0].update(level='B2', pass_threshold=79)
        self.assertEqual(len(validate(self.data)),2)

    def test_duplicate_and_cycle(self):
        other = copy.deepcopy(self.data['activities'][0])
        self.data['activities'].append(other)
        self.assertIn('unique ID',validate(self.data)[0])
        other.update(id='second',prerequisites=['a1-intro'])
        self.data['activities'][0]['prerequisites']=['second']
        self.assertIn('prerequisite graph contains a cycle',validate(self.data))

    def test_required_cannot_depend_on_optional(self):
        activity = self.data['activities'][0]
        self.data['activities'].append(dict(activity,id='optional',required=False))
        activity['prerequisites']=['optional']
        self.assertIn('required activity depends on optional activity',validate(self.data)[0])

    def test_release_requires_rights_review(self):
        self.data['ready_for_release']=True
        self.assertIn('release requires approved rights',validate(self.data)[0])


if __name__ == '__main__':
    unittest.main()
